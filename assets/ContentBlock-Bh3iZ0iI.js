import{a as e,c,n,o,s}from"./index-BwEAYy0n.js";import{t}from"./Reveal-BzVPKYzM.js";import{t as r}from"./Button-Bvx1-mBs.js";var i=o(`section`)`
  position: relative;
  padding: 10rem 8rem 10rem;
  display: flex;
  align-items: center;
  height: 100%;

  ${e=>e.backgroundcolor&&`background-color: `+e.backgroundcolor+`;`}
  ${e=>e.backgroundsvg&&`background-image: url(/img/svg/`+e.backgroundsvg+`); background-size: cover;`}
  
  @media only screen and (max-width: 1024px) {
    padding: 8rem 2rem 6rem;
    min-height: 400px;
  }

  @media only screen and (max-width: 768px) {
    padding: 4rem 2rem 3rem;
    min-height: 400px;
  }
`,a=o(`p`)`
  margin: 1.5rem 0 2rem 0;
  height: 100%;
`,l=o(`div`)`
  position: relative;
  width: 100%;
  max-width: 540px;
  height: 100%;
`,u=o(`div`)`
  display: flex;
  justify-content: space-between;
  max-width: 100%;

  @media screen and (min-width: 1024px) {
    max-width: 80%;
  }

  button:last-child {
    margin-left: 20px;
  }
`,d=e(),f=({icon:e,title:o,content:f,button:p,secondContent:m,id:h,backgroundcolor:g,backgroundsvg:_,titleSize:v,fadeRight:y,person:b})=>d.jsx(i,{backgroundsvg:_,backgroundcolor:g,children:d.jsx(t,{className:`w-100`,from:y?`right`:`left`,children:d.jsxs(s,{justify:b?`space-around`:`space-between`,align:b?`middle`:`top`,id:h,children:[d.jsx(c,{lg:{span:11,order:0},md:{span:11,order:0},sm:{span:12,order:0},xs:{span:24,order:1},children:m||d.jsx(n,{src:e,width:`100%`,height:`100%`})}),d.jsx(c,{className:b?`d-flex align-items-center justify-content-center`:``,lg:{span:11,order:1},md:{span:11,order:1},sm:{span:11,order:1},xs:{span:24,order:0},children:d.jsxs(l,{children:[d.jsx(`h6`,{style:v?{fontSize:v}:{},children:o}),d.jsx(a,{children:f}),d.jsx(u,{children:typeof p==`object`&&p.map((e,c)=>d.jsx(r,{backgroundcolor:e.color,fixedWidth:!0,children:e.title},c))})]})})]})})}),p=o(`section`)`
  position: relative;
  padding: 10rem 8rem 10rem;
  display: flex;
  align-items: center;
  height: 100%;

  ${e=>e.backgroundcolor&&`background-color: `+e.backgroundcolor+`;`}
  ${e=>e.backgroundsvg&&`background-image: url(/img/svg/`+e.backgroundsvg+`); background-size: cover;`}

  @media only screen and (max-width: 1024px) {
    padding: 8rem 2rem 6rem;
    min-height: 400px;
  }

  @media only screen and (max-width: 768px) {
    padding: 4rem 2rem 3rem;
    min-height: 400px;
  }
`;o(`p`)`
  font-size: 16px;
  font-family: Neue Haas Medium;

  @media screen and (min-width: 992px) {
    font-size: 25px;
  }
`;var m=o(`p`)`
  margin: 1.5rem 0 2rem 0;
  height: 100%;
`,h=o(`div`)`
  position: relative;
  width: 100%;
  max-width: 540px;
  height: 100%;
`,g=({title:e,content:o,icon:r,secondContent:i,id:a,backgroundcolor:l,backgroundsvg:u,fadeRight:f,titleSize:g,person:_,button:v})=>d.jsxs(p,{backgroundsvg:u,backgroundcolor:l,children:[d.jsx(t,{className:`w-100`,from:f?`right`:`left`,children:d.jsxs(s,{justify:_?`space-around`:`space-between`,align:_?`middle`:`top`,id:a,children:[d.jsx(c,{className:_?`d-flex align-items-center justify-content-center`:``,lg:11,md:11,sm:11,xs:24,children:d.jsxs(h,{children:[d.jsx(`h6`,{style:g?{fontSize:g}:{},children:e}),d.jsx(m,{children:o})]})}),d.jsx(c,{lg:11,md:11,sm:12,xs:24,children:i||d.jsx(n,{src:r,width:`100%`,height:`100%`})})]})}),v]}),_=e=>e.type===`left`?d.jsx(f,{...e}):e.type===`right`?d.jsx(g,{...e}):null;export{_ as default};