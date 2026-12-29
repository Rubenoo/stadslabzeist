import{a,ft as t,o}from"./index-TmqSs1I7.js";var r=o(`button`)`
  background: ${a=>a.backgroundcolor||`#1B3888`};
  color: ${a=>a.textcolor||`#E4E4E4`};
  font-weight: 700;
  border: ${a=>a.backgroundcolor||`#1B3888`};
  border-radius: 30px;
  padding: 13px 1rem;
  cursor: pointer;
  margin-top: 0.625rem;
  min-width: 120px;
  transition: all 0.3s ease-in-out;
  font-family: Neue Haas Bold;
  font-size: 16px;

  @media screen and (min-width: 992px) {
    font-size: 19px;
  }
  &:hover,
  &:active,
  &:focus {
    filter: brightness(80%);
  }
`,i=a(),e=({backgroundcolor:a,textcolor:o,fixedWidth:e,children:n,onClick:s,linkTo:c})=>c?i.jsx(t,{to:c,children:i.jsx(r,{backgroundcolor:a,textcolor:o,fixedWidth:e,onClick:s,children:n})}):i.jsx(r,{backgroundcolor:a,textcolor:o,fixedWidth:e,onClick:s,children:n});export{e as t};