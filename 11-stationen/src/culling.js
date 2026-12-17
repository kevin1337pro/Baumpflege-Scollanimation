import {BufferGeometry, Box3, Mesh, Sphere, Vector3} from 'three';

// Static, indexed batches only. Split the triangle list in place along each
// region's longest axis. Every part shares the original vertex and index
// buffers, with an independent draw range and conservative local bounds.
function splitMesh(mesh) {
  const geo=mesh.geometry, index=geo.index.array, p=geo.attributes.position.array;
  const budget=Math.ceil(index.length/(3*16500));
  if(budget<2)return;
  const regions=[];
  function divide(start,end,parts){
    let x0=Infinity,y0=Infinity,z0=Infinity,x1=-Infinity,y1=-Infinity,z1=-Infinity;
    for(let i=start;i<end;i++){
      const v=index[i]*3,x=p[v],y=p[v+1],z=p[v+2];
      if(x<x0)x0=x;if(x>x1)x1=x;
      if(y<y0)y0=y;if(y>y1)y1=y;
      if(z<z0)z0=z;if(z>z1)z1=z;
    }
    if(parts>1){
      const dx=x1-x0,dy=y1-y0,dz=z1-z0;
      const axis=dy>dx&&dy>dz?1:dz>dx?2:0;
      const plane=1.5*(axis===0?x0+x1:axis===1?y0+y1:z0+z1);
      let cut=start;
      for(let i=start;i<end;i+=3){
        const a=index[i],b=index[i+1],c=index[i+2];
        if(p[3*a+axis]+p[3*b+axis]+p[3*c+axis]<plane){
          index[i]=index[cut];index[i+1]=index[cut+1];index[i+2]=index[cut+2];
          index[cut]=a;index[cut+1]=b;index[cut+2]=c;
          cut+=3;
        }
      }
      if(cut>start&&cut<end){
        const left=Math.max(1,Math.min(parts-1,Math.round(parts*(cut-start)/(end-start))));
        divide(start,cut,left);
        divide(cut,end,parts-left);
        return;
      }
    }
    const box=new Box3(new Vector3(x0,y0,z0),new Vector3(x1,y1,z1));
    const center=box.getCenter(new Vector3());
    let r2=0;
    for(let i=start;i<end;i++){
      const v=index[i]*3,x=p[v]-center.x,y=p[v+1]-center.y,z=p[v+2]-center.z;
      r2=Math.max(r2,x*x+y*y+z*z);
    }
    regions.push({start,count:end-start,box,sphere:new Sphere(center,Math.sqrt(r2)+1e-5)});
  }
  divide(0,index.length,budget);
  for(const [i,region] of regions.entries()){
    const part=i?new BufferGeometry():geo;
    if(i){
      part.attributes=geo.attributes;
      part.index=geo.index;
      const child=new Mesh(part,mesh.material);
      child.castShadow=mesh.castShadow;child.receiveShadow=mesh.receiveShadow;
      child.name=mesh.name+' '+i;
      mesh.add(child);
    }
    part.setDrawRange(region.start,region.count);
    part.boundingBox=region.box;
    part.boundingSphere=region.sphere;
  }
}

export function partition(group){
  const meshes=[];
  group.traverse(mesh=>{
    if(!mesh.isMesh||mesh.isInstancedMesh||mesh.isSkinnedMesh)return;
    const geo=mesh.geometry,position=geo.attributes.position;
    if(geo.index&&!geo.groups.length&&geo.drawRange.count===Infinity&&
       position.itemSize===3&&!position.isInterleavedBufferAttribute&&!mesh.material.transparent)meshes.push(mesh);
  });
  for(const mesh of meshes)splitMesh(mesh);
}
