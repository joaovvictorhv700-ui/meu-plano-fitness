document.getElementById("planoForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const nome = document.getElementById("nome").value;
  const objetivo = document.getElementById("objetivo").value;
  const nivel = document.getElementById("nivel").value;
  const dias = document.getElementById("dias").value;

  const treinoDiv = document.getElementById("treino");
  const dietaDiv = document.getElementById("dieta");

  let treino = "";
  let dieta = "";

  if (objetivo === "massa") {
    treino = `
      <h3>Plano de Treino - Ganho de Massa</h3>
      <ul>
        <li>Segunda: Peito e tríceps</li>
        <li>Terça: Costas e bíceps</li>
        <li>Quarta: Pernas</li>
        <li>Quinta: Ombros e abdômen</li>
        <li>Sexta: Treino full-body leve</li>
      </ul>
    `;
    dieta = `
      <h3>Dieta Recomendada</h3>
      <ul>
        <li>Refeições ricas em proteínas (frango, ovos, carne magra)</li>
        <li>Carboidratos complexos (arroz integral, batata-doce)</li>
        <li>Gorduras boas (azeite, castanhas, abacate)</li>
      </ul>
    `;
  }

  if (objetivo === "emagrecimento") {
    treino = `
      <h3>Plano de Treino - Emagrecimento</h3>
      <ul>
        <li>Segunda: HIIT + Abdominais</li>
        <li>Terça: Pernas e glúteos</li>
        <li>Quarta: Descanso ativo (caminhada leve)</li>
        <li>Quinta: Circuito funcional</li>
        <li>Sexta: Corrida ou bicicleta</li>
      </ul>
    `;
    dieta = `
      <h3>Dieta Recomendada</h3>
      <ul>
        <li>Alimentação hipocalórica e equilibrada</li>
        <li>Priorize vegetais, frutas e proteínas magras</li>
        <li>Evite açúcares e ultraprocessados</li>
      </ul>
    `;
  }

  if (objetivo === "definicao") {
    treino = `
      <h3>Plano de Treino - Definição</h3>
      <ul>
        <li>Segunda: Peito e ombros</li>
        <li>Terça: Pernas</li>
        <li>Quarta: HIIT + abdômen</li>
        <li>Quinta: Costas e bíceps</li>
        <li>Sexta: Full-body moderado</li>
      </ul>
    `;
    dieta = `
      <h3>Dieta Recomendada</h3>
      <ul>
        <li>Alta em proteínas, moderada em carboidratos</li>
        <li>Evite retenção: reduza sal e bebidas alcoólicas</li>
        <li>Inclua muita água e fibras</li>
      </ul>
    `;
  }

  treinoDiv.innerHTML = treino;
  dietaDiv.innerHTML = dieta;

  document.getElementById("resultado").classList.remove("oculto");
});
