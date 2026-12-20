import{a as e,i as t,n,r,t as i}from"./index-CFbQ3POk.js";function a({photos:a,popup:o,pick:s,reset:c,remove:l,busy:u,say:d}){let f=e=>document.getElementById(e),p=(e,t)=>{let n=document.createElement(`template`);n.innerHTML=t,e.append(n.content)};p(f(`world`),`<input id="file" type="file" accept="image/*" multiple hidden />`),p(document.querySelector(`.top nav`),`<button id="share" class="round" title="保存分享">
            <svg aria-hidden="true"><use href="#i-share" /></svg
            ><span id="shareLabel">保存分享</span>
          </button>`),p(document.querySelector(`.filmControls`),`<button id="removePhoto">移除这张</button>`),p(document.body,`<dialog id="send" aria-labelledby="sendTitle">
      <div class="frame">
        <button data-close aria-label="关闭分享" class="close" id="closeSend">
          <svg aria-hidden="true"><use href="#i-close" /></svg>
        </button>
        <div class="seal">
          <svg aria-hidden="true"><use href="#i-letter" /></svg>
        </div>
        <h2 id="sendTitle">保存这棵树</h2>
        <section id="draft">
          <p class="note" id="draftStatus"></p>
          <div id="thumbs" aria-label="待保存的照片"></div>
          <button class="plain wide" id="pickMore">
            <svg aria-hidden="true"><use href="#i-photo" /></svg
            ><span>选择照片</span>
          </button>
          <div id="withPhotos">
            <label for="memo" class="fieldLabel"
              >给谁的<span>仅本机可见 · 可不填</span></label
            >
            <input
              id="memo"
              type="text"
              placeholder="给这份链接加个备注"
              autocomplete="off"
              maxlength="28"
            />
            <p class="fine">
              保存时会上传加密后的照片。拿到完整链接的人都能查看，请只分享你有权分享的照片。
            </p>
            <button class="gold wide" id="publish">保存并生成链接</button>
          </div>
          <button class="textAct" id="plain">分享无照片版</button>
        </section>
        <section id="result" hidden>
          <p id="resultNote" class="note"></p>
          <input readonly id="link" aria-label="贺卡链接" spellcheck="false" />
          <div class="pair">
            <button class="gold" id="copyLink">复制链接</button
            ><button class="plain" id="systemShare" hidden>分享</button>
          </div>
          <p id="resultTip" class="fine"></p>
          <a
            id="previewLink"
            class="textAct"
            target="_blank"
            rel="noopener noreferrer"
            >预览朋友看到的页面</a
          >
          <button id="again" class="plain wide">为下一位制作</button>
        </section>
        <section id="history" hidden>
          <p class="fine">
            备注和管理记录只保存在当前浏览器，清除网站数据后将无法在这里找回或撤销链接。
          </p>
          <div id="savedItems"></div>
        </section>
        <section id="withdraw" hidden>
          <p id="withdrawText" class="note"></p>
          <p class="fine">
            原链接将无法再加载这些照片。对方已经保存的照片不受影响，其他链接照常可用。
          </p>
          <div class="pair">
            <button class="plain" id="cancelWithdraw">取消</button
            ><button class="gold" id="confirmWithdraw">确认撤销</button>
          </div>
        </section>
        <section id="nextCard" hidden>
          <p class="note">
            开始新的一份会清空当前预览。已生成的链接和手机里的照片都会保留。
          </p>
          <div class="pair">
            <button id="cancelNext" class="plain">返回</button
            ><button id="confirmNext" class="gold">重新选照片</button>
          </div>
        </section>
        <p id="sendFeedback" role="status" hidden></p>
        <div class="sendFoot" id="sendFoot">
          <button id="backDraft" class="textAct">返回制作</button>
          <button id="historyOpen" class="textAct">已保存的链接</button>
        </div>
      </div>
    </dialog>`);let m=f(`send`),h=f(`sendFeedback`),g=null,_=null,v=!1,y=`draft`,b=[`draft`,`result`,`history`,`withdraw`,`nextCard`];function x(e=``){h.textContent=e,h.hidden=!e}function S(e){v=e,m.querySelectorAll(`button,input`).forEach(t=>t.disabled=e),m.setAttribute(`aria-busy`,String(e))}m.addEventListener(`cancel`,e=>{v&&e.preventDefault()});function C(e,t){y=e,x();for(let t of b)f(t).hidden=t!==e;f(`sendTitle`).textContent=t,f(`historyOpen`).hidden=e===`history`||!n().length,f(`backDraft`).hidden=e===`draft`,f(`sendFoot`).hidden=e===`withdraw`||e===`nextCard`||f(`backDraft`).hidden&&f(`historyOpen`).hidden,m.scrollTop=0,o(`send`)}function w(){C(`draft`,a.length?`保存这棵树`:`制作照片圣诞树`),f(`draftStatus`).textContent=a.length?`已选 `+a.length+` / 24 张 · 每次保存都会生成新链接`:`选好照片，保存后发给一位朋友。`;let e=f(`thumbs`);e.replaceChildren(),e.hidden=!a.length,a.forEach((t,n)=>{let r=document.createElement(`button`),i=new Image;r.type=`button`,r.setAttribute(`aria-label`,`移除第 `+(n+1)+` 张`),i.alt=``,i.src=t.img.src;let a=document.createElement(`span`);a.textContent=`×`,r.append(i,a),r.onclick=()=>{l(n),w()},e.append(r)}),f(`withPhotos`).hidden=!a.length,f(`pickMore`).hidden=a.length>=24,f(`pickMore`).className=a.length?`textAct more`:`gold wide`,f(`pickMore`).querySelector(`span`).textContent=a.length?`继续添加照片`:`选择照片`,f(`plain`).hidden=a.length>0,f(`publish`).disabled=u()||!a.length}function T(e=null,t=!0){let n=e?i(e):r;C(`result`,e?`链接已生成`:`分享圣诞树`),f(`resultNote`).textContent=e?(e.label?e.label+` · `:``)+e.count+` 张照片已保存`:`这条链接只包含互动圣诞树。`,f(`resultTip`).textContent=t?e?`请复制完整链接。任何拿到它的人都能看到这组照片。`:`朋友可以直接观看和互动，无法添加照片。`:`浏览器无法保存管理记录，请先复制完整链接。`,f(`link`).value=n,f(`link`).scrollLeft=0,f(`copyLink`).textContent=`复制链接`,f(`systemShare`).hidden=!navigator.share,f(`again`).hidden=!e,f(`previewLink`).hidden=!e,f(`previewLink`).href=n,_=e}function E(e){return e.label||new Date(e.date).toLocaleString(`zh-CN`,{month:`numeric`,day:`numeric`,hour:`2-digit`,minute:`2-digit`,second:`2-digit`,hour12:!1})}function D(){C(`history`,`已保存的链接`);let e=f(`savedItems`);e.replaceChildren();let t=n();t.length||(e.textContent=`当前浏览器里还没有保存的链接。`);for(let n of t){let t=document.createElement(`div`),r=document.createElement(`button`),i=document.createElement(`strong`),a=document.createElement(`small`),o=document.createElement(`button`);i.textContent=E(n),a.textContent=n.count+` 张照片 · 查看链接`,r.append(i,a),r.onclick=()=>T(n),o.textContent=`撤销`,o.onclick=()=>{_=n,C(`withdraw`,`撤销这条链接？`),f(`withdrawText`).textContent=E(n)+` · `+n.count+` 张照片`},t.append(r,o),e.append(t)}}f(`historyOpen`).onclick=D,f(`cancelWithdraw`).onclick=D,f(`confirmWithdraw`).onclick=async()=>{if(!v&&_){S(!0),x(`正在撤销链接…`);try{await t(_),_.id===(g==null?void 0:g.id)&&(g=null),_=null,D(),x(`已撤销这条链接。`)}catch(t){var e;x([401,403].includes((e=t.response)==null?void 0:e.status)?`需要站主身份，请重新登录。`:`未能确认删除，请检查网络后再试。`)}finally{S(!1)}}},f(`backDraft`).onclick=w,f(`pickMore`).onclick=()=>{m.close(),s()},f(`plain`).onclick=()=>T(),f(`publish`).onclick=async()=>{if(v||u()||!a.length)return;S(!0);let t=f(`publish`);t.textContent=`正在加密照片…`,x();try{let n=await e(a.map(e=>e.data),f(`memo`).value.trim(),(e,n)=>{t.textContent=n===1?`正在保存…`:`正在保存 `+(e+1)+` / `+n});g=n.item,T(g,n.persistent)}catch(e){var n,r;x(e.message===`unsupported`?`请用 Safari 或 Chrome 打开后保存。`:[401,403].includes((n=e.response)==null?void 0:n.status)?`需要站主身份。请刷新后重新登录，再选择照片。`:((r=e.response)==null?void 0:r.status)===429?`保存次数较多，请稍后再试，照片仍在。`:`保存未完成，照片仍在。请检查网络后再试。`)}finally{t.textContent=`保存并生成链接`,S(!1)}};function O(){g=_=null,f(`memo`).value=``,m.close(),c(),s()}return f(`again`).onclick=()=>{a.length&&(g==null?void 0:g.id)!==(_==null?void 0:_.id)?C(`nextCard`,`为下一位制作？`):O()},f(`confirmNext`).onclick=O,f(`cancelNext`).onclick=w,f(`link`).onclick=()=>f(`link`).select(),f(`copyLink`).onclick=async()=>{let e=f(`link`),t=e.value,n=!1;try{await navigator.clipboard.writeText(t),n=!0}catch{e.focus(),e.select(),e.setSelectionRange(0,t.length);try{n=document.execCommand(`copy`)}catch{}}t===e.value&&(f(`copyLink`).textContent=n?`已复制`:`长按链接复制`)},f(`systemShare`).onclick=async()=>{try{await navigator.share({title:`Merry Christmas`,url:f(`link`).value})}catch(e){e.name!==`AbortError`&&x(`请点「复制链接」，再发给朋友。`)}},f(`share`).onclick=()=>{u()?d(`正在处理照片，请稍等。`):g&&n().some(e=>e.id===g.id)?T(g):w()},window.addEventListener(`storage`,()=>{y===`history`&&m.open&&!v&&D()}),{get locked(){return v},changed(){g=null,f(`share`).classList.toggle(`hasPhotos`,a.length>0)}}}export{a as installSharing};