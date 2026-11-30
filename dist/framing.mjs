export function frameImage(image,area,frame){
  const scale=Math.max(area.w/image.width,area.h/image.height)*frame.zoom;
  const w=image.width*scale,h=image.height*scale;
  frame.x=Math.max(-(w-area.w)/2,Math.min((w-area.w)/2,frame.x));
  frame.y=Math.max(-(h-area.h)/2,Math.min((h-area.h)/2,frame.y));
  return {x:area.x+(area.w-w)/2+frame.x,y:area.y+(area.h-h)/2+frame.y,w,h};
}
