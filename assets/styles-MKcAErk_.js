import{o}from"./index-TmqSs1I7.js";var t,n={onTouchStart:o=>{let n=o.target.closest(`.scrollable`);t=n?{y:o.touches[0].clientY,atTop:n.scrollTop<=1,atBottom:n.scrollTop+n.clientHeight>=n.scrollHeight-1}:void 0},onTouchEnd:o=>{if(!t)return;let n=t.y-o.changedTouches[0].clientY;n>50&&t.atBottom&&window.fullpage_api.moveSectionDown(),n<-50&&t.atTop&&window.fullpage_api.moveSectionUp()}},r=o(`p`)`
  font-size: 18px;
  white-space: pre-wrap;
  font-family: Neue Haas Medium;
  color: #1b3888;
  max-height: 350px;
  overflow-y: scroll;
  @media screen and (min-width: 992px) {
    font-size: 20px;
    padding-right: 15px;
    max-height: 100%;
    overflow-y: hidden;
  }
`,i=o(`h1`)`
  font-size: 58px;
  white-space: nowrap;
  color: #1b3888;
  text-align: center;
  @media screen and (min-width: 992px) {
    font-size: 100px;
    text-align: start;
  }
`,a=o(`h1`)`
  font-size: 58px;
  white-space: nowrap;
  color: #1b3888;
  text-align: center;
  padding-block: 1em;
  @media screen and (min-width: 992px) {
    font-size: 100px;
    text-align: center;
  }
`,e=o(`div`)`
  display: flex;
  align-items: center;
  justify-content: center;
  aspect-ratio: 1/1;

  ${o=>o.backgroundcolor&&`box-shadow: `+o.backgroundcolor+` 0px 5px 15px;`}

  ${o=>o.backgroundcolor&&`border: 1px `+o.backgroundcolor+`;`}

  ${o=>o.backgroundsvg&&`background-image: url(/img/svg/`+o.backgroundsvg+`); background-size: cover;`}
`,s=o(`h3`)`
  font-size: 24px;
  text-align: center;
  ${o=>o.textcolor?`color: `+o.textcolor+`;`:`color: #E4E4E4;`}
  @media screen and (min-width: 992px) {
    font-size: 35px;
  }
`,c=o(`section`)`
  background-image: url(/img/svg/Website-Achtergrond-roze-wit.svg);
  background-size: cover;
  text-align: center;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-content: center;
  justify-content: center;
`;export{r as a,a as i,i as n,c as o,s as r,n as s,e as t};