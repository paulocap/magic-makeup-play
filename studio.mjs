export const colors=['#f16b9b','#d64a60','#b78aeb','#73c9f3','#efb54d','#f6a582','#53c9a4','#7047ae'];
export const characters=[{skin:'#ffdbbc',hair:'#29232d',style:0},{skin:'#f7d1a7',hair:'#b88748',style:3},{skin:'#e2ab80',hair:'#4c3025',style:2},{skin:'#e2ab80',hair:'#211921',style:1},{skin:'#d79c73',hair:'#633b38',style:4}];
export const hairColors=['#29232d','#4c3025','#b88748','#a85138','#f16b9b','#73c9f3','#b78aeb','rainbow'];
export const tools=['lipstick','blush','eyeshadow','glitter'];
export function inside(tool,x,y){
 const ellipse=(cx,cy,rx,ry)=>((x-cx)/rx)**2+((y-cy)/ry)**2<=1;
 if(tool==='lipstick')return ellipse(160,190,24,12);
 if(tool==='blush')return ellipse(110,167,23,19)||ellipse(210,167,23,19);
 if(tool==='eyeshadow')return ellipse(123,119,23,10)||ellipse(197,119,23,10);
 return ellipse(160,143,70,76);
}
export class Studio{
 constructor(){this.character=0;this.tool='lipstick';this.color=0;this.strokes=[];this.active=null;this.hairStyle=null;this.hairColor=null;this.hairHistory=[]}
 selectCharacter(i){if(!characters[i])return;this.character=i;this.reset()}
 changeHair(style,color){this.hairHistory.push([this.hairStyle,this.hairColor]);if(Number.isInteger(style)&&style>=0&&style<=4)this.hairStyle=style;if(hairColors.includes(color))this.hairColor=color}
 undoHair(){const previous=this.hairHistory.pop();if(previous)[this.hairStyle,this.hairColor]=previous}
 selectTool(t){if(tools.includes(t))this.tool=t}
 selectColor(i){if(colors[i])this.color=i}
 begin(){this.end();this.active={tool:this.tool,color:colors[this.color],points:[]}}
 paint(x,y){if(!this.active||!Number.isFinite(x)||!Number.isFinite(y)||!inside(this.active.tool,x,y))return false;this.active.points.push({x,y});return true}
 end(){if(this.active?.points.length)this.strokes.push(this.active);this.active=null}
 undo(){this.end();this.strokes.pop()}
 reset(){this.active=null;this.strokes=[];this.hairStyle=null;this.hairColor=null;this.hairHistory=[]}
}
