let alunos = [];
let alunoEmEdicao = null;
let ctx = document.getElementById("grafico");
let grafico = new Chart(ctx, {
  type: "bar",
    data: {
    labels: [],
    datasets: [{
      label: "Média dos Alunos",
      data: [],
      borderWidth: 1
    }]
  },

  options: {
    scales: {
      y: {
        beginAtZero: true,
        max: 10
      }
    }
  }
});

document.getElementById("formAluno")
.addEventListener("submit", function(event){

  event.preventDefault();
  let nome = document.getElementById("nome").value;
  let nota1 = Number(document.getElementById("nota1").value);
  let nota2 = Number(document.getElementById("nota2").value);
  let nota3 = Number(document.getElementById("nota3").value);
  let nota4 = Number(document.getElementById("nota4").value);
  let media = (nota1 + nota2 + nota3 + nota4) / 4;
  let situacao;
  if(media >= 7){

    situacao = "Aprovado";

  }else if(media >= 5){

    situacao = "Recuperação";

  }else{

    situacao = "Reprovado";

  }

  if(alunoEmEdicao !== null){
    alunos[alunoEmEdicao] = {
      nome,
      nota1,
      nota2,
      nota3,
      nota4,
      media,
      situacao
    };
    alunoEmEdicao = null;
    document.querySelector('button[type="submit"]').textContent = "Cadastrar";
  } else {
    alunos.push({
      nome,
      nota1,
      nota2,
      nota3,
      nota4,
      media,
      situacao
    });
  }

  atualizarTabela();
  atualizarGrafico();
  document.getElementById("formAluno").reset();

});

function atualizarTabela(){

  let tabela = document.getElementById("tabelaAlunos");
  tabela.innerHTML = "";
  alunos.forEach(function(aluno, index){

    tabela.innerHTML += `
      <tr>
        <td>${aluno.nome}</td>
        <td>${aluno.nota1}</td>
        <td>${aluno.nota2}</td>
        <td>${aluno.nota3}</td>
        <td>${aluno.nota4}</td>
        <td>${aluno.media.toFixed(1)}</td>
        <td>${aluno.situacao}</td>
        <td>
          <button class="btn-editar" onclick="editarAluno(${index})">Editar</button>
          <button class="btn-deletar" onclick="deletarAluno(${index})">Deletar</button>
        </td>
      </tr>
    `;

  });

}

function editarAluno(index){
  let aluno = alunos[index];
  document.getElementById("nome").value = aluno.nome;
  document.getElementById("nota1").value = aluno.nota1;
  document.getElementById("nota2").value = aluno.nota2;
  document.getElementById("nota3").value = aluno.nota3;
  document.getElementById("nota4").value = aluno.nota4;
  document.querySelector('button[type="submit"]').textContent = "Atualizar";
  alunoEmEdicao = index;
  window.scrollTo(0, 0);
}

function deletarAluno(index){
  alunos.splice(index, 1);
  atualizarTabela();
  atualizarGrafico();
}

function atualizarGrafico(){

  grafico.data.labels =
  alunos.map(aluno => aluno.nome);

  grafico.data.datasets[0].data =
  alunos.map(aluno => aluno.media);

  grafico.data.datasets[0].backgroundColor = alunos.map(aluno => {
    if(aluno.situacao === "Aprovado") return "#88cdff";

    else if(aluno.situacao === "Reprovado") return "#BC544B";
  
    else if(aluno.situacao === "Recuperação") return "#892CDC";
  });
  grafico.update();

}