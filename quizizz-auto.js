
(function(){
  function criarBotaoFlutuante(){
    if(document.getElementById("autoQuizBtn")) return;
    const btn=document.createElement("button");
    btn.id="autoQuizBtn";
    btn.innerText="✅ Auto Quiz";
    Object.assign(btn.style,{
      position:"fixed",
      bottom:"20px",
      right:"20px",
      zIndex:"9999",
      padding:"10px",
      background:"#4CAF50",
      color:"white",
      border:"none",
      borderRadius:"10px",
      fontSize:"16px",
      boxShadow:"0 2px 6px rgba(0,0,0,0.3)",
      cursor:"pointer"
    });
    btn.onclick=resolverPergunta;
    document.body.appendChild(btn);
  }

  function obterBanco(){
    return JSON.parse(localStorage.getItem("quizizzBanco")||"{}");
  }

  function salvarBanco(banco){
    localStorage.setItem("quizizzBanco",JSON.stringify(banco));
  }

  function resolverPergunta(){
    const banco=obterBanco();
    const perguntaEl=document.querySelector('[data-testid="question-text"]');
    const opcoesEls=document.querySelectorAll('[data-testid="answer-option"]');
    if(!perguntaEl||opcoesEls.length===0){
      alert("❌ Pergunta ou opções não encontradas.");
      return;
    }
    const pergunta=perguntaEl.innerText.trim();
    const respostaSalva=banco[pergunta];
    if(respostaSalva){
      let encontrou=false;
      opcoesEls.forEach(opcao=>{
        if(opcao.innerText.trim().toLowerCase()===respostaSalva.toLowerCase()){
          opcao.click();
          encontrou=true;
        }
      });
      if(encontrou){
        console.log("✅ Resposta automática:",respostaSalva);
      }else{
        alert("⚠️ Resposta salva não está entre as opções.");
      }
    }else{
      alert("❔ Pergunta nova. Se errar, a resposta será aprendida.");
    }

    setTimeout(()=>{
      const feedback=document.querySelector('[data-testid="correct-answer"]');
      if(feedback){
        const correta=feedback.innerText.trim();
        banco[pergunta]=correta;
        salvarBanco(banco);
        console.log("📚 Aprendido:",pergunta,"→",correta);
      }
    },1500);
  }

  criarBotaoFlutuante();
})();
