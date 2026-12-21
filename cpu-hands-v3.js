/* CPU hand tracking for browsers without WebGL. Reuses the MediaPipe Lite models. */
(function (scope) {
  'use strict';
  const urls = new URL('.', document.currentScript.src);
  function script(url) {
    return new Promise((yes, no) => {
      const s = document.createElement('script');
      s.onload = yes;
      s.onerror = no;
      s.src = url;
      document.head.appendChild(s);
    });
  }
  async function bytes(file) {
    const response = await fetch(new URL(file, urls));
    if (!response.ok) throw Error('Missing local hand model');
    return new Uint8Array(await response.arrayBuffer());
  }
  async function createRuntime() {
    const simd = WebAssembly.validate(
      Uint8Array.from([
        0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10, 10, 1, 8, 0, 65, 0, 253, 15, 253,
        98, 11,
      ]),
    );
    const name = 'tflite_web_api_cc' + (simd ? '_simd' : '');
    const [_, wasmBinary] = await Promise.all([script(new URL(name + '.js', urls)), bytes(name + '.wasm')]);
    return scope.tflite_web_api_ModuleFactory({ wasmBinary });
  }
  function network(runtime, weights, size) {
    const ptr = runtime._malloc(weights.length);
    runtime.HEAPU8.set(weights, ptr);
    const status = runtime.TFLiteWebModelRunner.CreateFromBufferAndOptions(ptr, weights.length, {
      numThreads: 1,
      enableProfiling: false,
      maxProfilingBufferEntries: 1024,
    });
    if (!status.ok()) throw Error(status.errorMessage());
    const runner = status.value(),
      input = runner.GetInputs().get(0),
      outputs = runner.GetOutputs();
    const tensors = Array.from({ length: outputs.size() }, (_, i) => outputs.get(i));
    const tile = document.createElement('canvas');
    tile.width = tile.height = size;
    const ctx = tile.getContext('2d', { alpha: false, willReadFrequently: true });
    return function (frame, x, y, side, angle) {
      const k = size / side,
        c = Math.cos(angle) * k,
        s = Math.sin(angle) * k;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, size, size);
      ctx.setTransform(c, -s, s, c, size / 2 - x * c - y * s, size / 2 + x * s - y * c);
      ctx.drawImage(frame, 0, 0);
      const pixels = ctx.getImageData(0, 0, size, size).data,
        data = input.data();
      for (let i = 0, j = 0; i < pixels.length; i += 4) {
        data[j++] = pixels[i] / 255;
        data[j++] = pixels[i + 1] / 255;
        data[j++] = pixels[i + 2] / 255;
      }
      if (!runner.Infer()) throw Error('Hand inference failed');
      return tensors.map((o) => o.data());
    };
  }
  const anchors = [];
  for (const [step, count] of [
    [8, 2],
    [16, 6],
  ]) {
    for (let y = step / 2; y < 192; y += step)
      for (let x = step / 2; x < 192; x += step) {
        for (let i = 0; i < count; i++) anchors.push([x - 96, y - 96]);
      }
  }
  async function create() {
    const [runtime, packed, lm] = await Promise.all([
      createRuntime(),
      bytes('hands_solution_packed_assets.data'),
      bytes('hand_landmark_lite.tflite'),
    ]);
    // palm_detection_lite offsets in the installed 0.4.1675469240 data bundle.
    const detect = network(runtime, packed.subarray(2341291, 4326731), 192),
      locate = network(runtime, lm, 224);
    // Reuse a recent, confidently detected crop for a few frames. A fresh palm
    // detection is still performed periodically, and immediately if tracking fails.
    let crop=null, reuse=0;
    function landmarks(frame,rect,W,H,threshold) {
      const {x,y,size,angle}=rect;
      const c=Math.cos(angle),s=Math.sin(angle);
      const [points,confidence]=locate(frame,x,y,size,angle);
      if (!(confidence[0]>threshold))return null;
      const hand=Array.from({length:21},(_,i)=>{
        const dx=((points[i*3]-112)*size)/224,dy=((points[i*3+1]-112)*size)/224;
        return {x:(x+dx*c-dy*s)/W,y:(y+dx*s+dy*c)/H,z:points[i*3+2]*size/(224*W)};
      });
      if(!hand.every(p=>Number.isFinite(p.x+p.y+p.z)))return null;
      const wrist=hand[0],middle=hand[9];
      if(Math.hypot((wrist.x-middle.x)*W,(wrist.y-middle.y)*H)<4)return null;
      return hand;
    }
    function read(frame) {
      const W=frame.videoWidth||frame.width,H=frame.videoHeight||frame.height;
      if(!W||!H)return [];
      if(crop&&crop.W===W&&crop.H===H&&reuse<2) {
        const tracked=landmarks(frame,crop,W,H,0.53);
        if(tracked){reuse++;return [tracked];}
      }
      const side=Math.max(W,H);
      const [boxes,scores]=detect(frame,W/2,H/2,side,0);
      let idx=-1,best=0.53;
      for(let i=0;i<scores.length;i++)if(scores[i]>best){idx=i;best=scores[i];}
      if(idx<0){crop=null;return [];}
      const pos=idx*18,scale=side/192;
      const midX=W/2+(anchors[idx][0]+boxes[pos])*scale,
        midY=H/2+(anchors[idx][1]+boxes[pos+1])*scale;
      const palm=Math.max(boxes[pos+2],boxes[pos+3])*scale;
      if(!Number.isFinite(palm)||palm<4){crop=null;return [];}
      const angle=Math.atan2(boxes[pos+8]-boxes[pos+4],boxes[pos+5]-boxes[pos+9]);
      const rect={x:midX+Math.sin(angle)*palm*0.5,
        y:midY-Math.cos(angle)*palm*0.5,size:palm*2.6,angle,W,H};
      const hand=landmarks(frame,rect,W,H,0.56);
      if(!hand){crop=null;return [];}
      crop=rect;reuse=0;
      return [hand];
    }
    let result = () => {};
    return {
      onResults(cb) {
        result = cb;
      },
      async send({ image }) {
        result({ multiHandLandmarks: read(image) });
      },
    };
  }
  scope.createLocalHands = create;
})(window);
