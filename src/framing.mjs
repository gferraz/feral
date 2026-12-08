export function frameImage(image,area,frame){
  const scale=Math.max(area.w/image.width,area.h/image.height)*frame.zoom;
  const w=image.width*scale,h=image.height*scale;
  frame.x=Math.max(-(w-area.w)/2,Math.min((w-area.w)/2,frame.x));
  frame.y=Math.max(-(h-area.h)/2,Math.min((h-area.h)/2,frame.y));
  return {x:area.x+(area.w-w)/2+frame.x,y:area.y+(area.h-h)/2+frame.y,w,h};
}

export function frameSticker(image,area,frame){
  const scale=Math.min(area.w/image.width,area.h/image.height)*frame.zoom;
  const w=image.width*scale,h=image.height*scale;
  const cx=area.x+area.w/2,cy=area.y+area.h/2;
  frame.x=Math.max(80-cx-w/2,Math.min(1000-cx+w/2,frame.x));
  frame.y=Math.max(200-cy-h/2,Math.min(1780-cy+h/2,frame.y));
  return{x:cx-w/2+frame.x,y:cy-h/2+frame.y,w,h};
}
