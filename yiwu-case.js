(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-yw-tabs]').forEach(group => {
    const tabs = [...group.querySelectorAll('[role=tab]')];
    const panels = [...group.querySelectorAll('[role=tabpanel]')];
    const arrows = [...group.querySelectorAll('[data-step]')];
    let current = 0;
    function activate(index, keyboard = false) {
      if (index < 0 || index >= tabs.length) return;
      current = index;
      tabs.forEach((tab, i) => {
        tab.setAttribute('aria-selected', String(i === index));
        tab.tabIndex = i === index ? 0 : -1;
        panels[i].getAnimations().forEach(animation => animation.cancel());
        panels[i].hidden = i !== index;
      });
      arrows.forEach(button => { button.disabled = current + Number(button.dataset.step) < 0 || current + Number(button.dataset.step) >= tabs.length; });
      const bar = tabs[index].parentElement;
      // Only move the tab strip; never scroll the document on selection.
      bar.scrollTo({left: Math.max(0,tabs[index].offsetLeft - bar.offsetLeft - 20),behavior:keyboard || reduced ? 'instant' : 'smooth'});
      if (keyboard) tabs[index].focus({preventScroll:true});
      else if (!reduced && panels[index].animate) panels[index].animate([{opacity:.35,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}],{duration:180,easing:'cubic-bezier(0.23,1,0.32,1)'});
    }
    tabs.forEach((tab,index) => {
      tab.addEventListener('click',()=>activate(index));
      tab.addEventListener('keydown',event=>{
        const next={ArrowRight:(index+1)%tabs.length,ArrowLeft:(index-1+tabs.length)%tabs.length,Home:0,End:tabs.length-1}[event.key];
        if(next===undefined)return;
        event.preventDefault();activate(next,true);
      });
    });
    arrows.forEach(button=>button.addEventListener('click',()=>activate(current+Number(button.dataset.step))));
    arrows.forEach(button=>{button.disabled=Number(button.dataset.step)<0;});
  });
  const discovery=document.querySelector('.yw-discovery');
  if(!discovery)return;
  const sticky=discovery.querySelector('.yw-discovery-sticky');
  const buttons=[...discovery.querySelectorAll('.yw-finding h3>button')];
  const bodies=[...discovery.querySelectorAll('.yw-finding-body')];
  const progress=[...discovery.querySelectorAll('.yw-finding-progress button')];
  let active=0,scrollDriven=false,frame=0;
  function show(index,animate=true){
    if(index===active && bodies[index].hidden===false)return;
    active=index;
    buttons.forEach((button,i)=>button.setAttribute('aria-expanded',String(i===index)));
    bodies.forEach((body,i)=>{body.getAnimations().forEach(a=>a.cancel());body.hidden=i!==index;});
    progress.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
    if(animate&&!reduced)bodies[index].animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'translateY(0)'}],{duration:220,easing:'cubic-bezier(0.23,1,0.32,1)'});
  }
  function measure(){
    discovery.classList.remove('is-scroll-driven');
    let tallest=0;
    bodies.forEach(body=>{body.hidden=false;tallest=Math.max(tallest,body.offsetHeight);body.hidden=true;});
    bodies[active].hidden=false;
    if(innerWidth>820){bodies.forEach(body=>body.style.minHeight=tallest+'px');}
    else bodies.forEach(body=>body.style.minHeight='');
    const height=sticky.offsetHeight;
    scrollDriven=innerWidth>820 && height<innerHeight-100;
    discovery.classList.toggle('is-scroll-driven',scrollDriven);
    discovery.style.setProperty('--finding-height',height+'px');
    discovery.style.setProperty('--finding-top',Math.max(80,(innerHeight-height)/2)+'px');
    discovery.querySelector('.yw-progress-hint').textContent=scrollDriven?'继续滚动，或选择一项':'选择一项，查看需求与设计回应';
  }
  function update(){
    frame=0;if(!scrollDriven)return;
    const rect=discovery.getBoundingClientRect();
    const top=parseFloat(discovery.style.getPropertyValue('--finding-top'));
    const distance=discovery.offsetHeight-sticky.offsetHeight;
    const ratio=Math.max(0,Math.min(.999,(top-rect.top)/Math.max(1,distance)));
    show(Math.floor(ratio*buttons.length));
  }
  function select(index){
    show(index);
    if(scrollDriven){
      const top=parseFloat(discovery.style.getPropertyValue('--finding-top'));
      const start=scrollY+discovery.getBoundingClientRect().top-top;
      const distance=discovery.offsetHeight-sticky.offsetHeight;
      scrollTo({top:start+distance*((index+.12)/buttons.length),behavior:'instant'});
    }
  }
  buttons.forEach((button,i)=>button.addEventListener('click',()=>select(i)));
  progress.forEach((button,i)=>button.addEventListener('click',()=>select(i)));
  addEventListener('scroll',()=>{if(!frame)frame=requestAnimationFrame(update);},{passive:true});
  addEventListener('resize',()=>{measure();update();});
  measure();
})();
