const Store={
  local(){try{return JSON.parse(localStorage.getItem("results")||"[]")}catch(e){return[]}},
  async save(r){
    try{const a=Store.local();a.push(r);localStorage.setItem("results",JSON.stringify(a))}catch(e){}
    if(window.CONFIG&&CONFIG.endpoint){
      try{await fetch(CONFIG.endpoint,{method:"POST",mode:"no-cors",headers:{"Content-Type":"text/plain"},body:JSON.stringify(r)})}catch(e){}
    }
  },
  async all(key){
    if(window.CONFIG&&CONFIG.endpoint){
      const res=await fetch(CONFIG.endpoint+"?key="+encodeURIComponent(key));
      return await res.json();
    }
    return Store.local();
  },
  mine(user,quiz){
    const a=Store.local().filter(r=>r.user===user&&r.quiz===quiz);
    return{n:a.length,best:a.reduce((m,r)=>Math.max(m,r.score),0)};
  }
};
