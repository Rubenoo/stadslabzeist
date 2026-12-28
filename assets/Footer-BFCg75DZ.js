import{a,n,o,r}from"./index-BwEAYy0n.js";var i=o(`a`)`
  font-family: "Neue Haas Bold";
  color: #1b3888;
`,e=o(`footer`)`
  background: #e4e4e4;
  margin-right: auto;
  margin-left: auto;
  font-family: "Neue Haas Bold" !important;
  width: 100%;
  bottom: 0;
  position: fixed;
  transition: all 0.3s ease-in-out;
  visibility: ${a=>a.show?`visible`:`hidden`};
  opacity: ${a=>a.show?`1`:`0`};
`,t=o(`div`)`
  width: 100%;
  display: flex;
  justify-content: end;
  text-align: center;
  align-items: center;
  transition: all 0.1s ease-in-out;

  a {
    &:hover,
    &:active,
    &:focus {
      -webkit-transform: scale(1.1);
      -ms-transform: scale(1.1);
      transform: scale(1.1);
    }
  }

  div {
    cursor: pointer;
    margin-right: 15px;
    width: 25px;
    height: 25px;

    &:hover {
      fill: rgb(255, 130, 92);
    }
  }
`,s=a(),c=({show:a,relative:o})=>{let c=({href:a,src:o})=>s.jsx(`a`,{href:a,target:`_blank`,rel:`noopener noreferrer`,"aria-label":o,className:`pe-3`,children:s.jsx(n,{src:o,width:`50px`,height:`50px`})},o);return s.jsx(s.Fragment,{children:s.jsx(e,{show:a,relative:o,children:s.jsxs(r,{border:!0,children:[s.jsxs(`div`,{className:`d-flex flex-row justify-content-between align-items-center py-2`,children:[s.jsx(`div`,{className:`w-100`}),s.jsx(`div`,{className:`w-100 text-nowrap text-center d-lg-flex flex-column align-items-center justify-content-center d-none`,children:s.jsxs(`div`,{className:`d-none d-lg-block`,children:[s.jsx(`div`,{children:s.jsx(i,{className:`w-100`,style:{fontSize:`19px`},target:`_blank`,href:`http://maps.google.nl/?q=Weteringlaan+1,+3732+HZ+De+Bilt`,children:`WETERINGLAAN 1, 3732 HZ ZEIST`})}),s.jsx(`div`,{children:s.jsx(i,{className:`w-100`,style:{fontSize:`19px`},target:`_blank`,href:`mailto: WIJZIJN@STADSLABZEIST.NL`,children:`WIJZIJN@STADSLABZEIST.NL`})})]})}),s.jsxs(t,{className:`w-100`,children:[s.jsx(c,{href:`https://www.instagram.com/stadslabzeist/`,src:`instagram.svg`}),s.jsx(c,{href:`https://www.linkedin.com/company/stadslab-zeist/`,src:`linkedin.svg`})]})]}),s.jsxs(`div`,{className:`d-lg-none d-block text-center pb-2`,children:[s.jsx(`div`,{children:s.jsx(i,{style:{fontSize:`13px`},className:`w-100`,target:`_blank`,href:`http://maps.google.nl/?q=Weteringlaan+1,+3732+HZ+De+Bilt`,children:`WETERINGLAAN 1, 3732 HZ ZEIST`})}),s.jsx(`div`,{children:s.jsx(i,{style:{fontSize:`13px`},className:`w-100`,target:`_blank`,href:`mailto: WIJZIJN@STADSLABZEIST.NL`,children:`WIJZIJN@STADSLABZEIST.NL`})})]})]})})})};export{c as t};