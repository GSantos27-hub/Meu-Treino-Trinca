import { NextRequest, NextResponse } from "next/server";

type LibraryExercise = {
  id: string;
  name: string;
  muscle: string;
  equipment: string;
  instructions: string;
};

// Biblioteca local inicial do Meu Treino. Não depende de API, chave ou assinatura.
const exercises: LibraryExercise[] = [
  { id: "ex001", name: "Supino reto com barra", muscle: "Peitoral", equipment: "Barra", instructions: "Deite no banco, mantenha os pés apoiados e empurre a barra verticalmente. Desça com controle." },
  { id: "ex002", name: "Supino inclinado com barra", muscle: "Peitoral", equipment: "Barra", instructions: "No banco inclinado, desça a barra até a parte superior do peito e empurre sem perder o controle." },
  { id: "ex003", name: "Supino reto com halteres", muscle: "Peitoral", equipment: "Halteres", instructions: "Deitado, mantenha os halteres ao lado do peito e empurre para cima, sem bater os pesos." },
  { id: "ex004", name: "Supino inclinado com halteres", muscle: "Peitoral", equipment: "Halteres", instructions: "No banco inclinado, empurre os halteres para cima e desça até uma amplitude confortável." },
  { id: "ex005", name: "Crucifixo reto com halteres", muscle: "Peitoral", equipment: "Halteres", instructions: "Com leve flexão dos cotovelos, abra os braços e retorne aproximando as mãos sobre o peito." },
  { id: "ex006", name: "Crucifixo inclinado com halteres", muscle: "Peitoral", equipment: "Halteres", instructions: "No banco inclinado, abra os braços com cotovelos semiflexionados e retorne controlando." },
  { id: "ex007", name: "Crossover na polia alta", muscle: "Peitoral", equipment: "Polia", instructions: "Puxe as alças em arco para a frente e para baixo, aproximando as mãos." },
  { id: "ex008", name: "Crossover na polia baixa", muscle: "Peitoral", equipment: "Polia", instructions: "Puxe as alças de baixo para cima, aproximando as mãos à frente do peito." },
  { id: "ex009", name: "Flexão de braços", muscle: "Peitoral", equipment: "Peso corporal", instructions: "Mantenha o corpo alinhado e flexione os cotovelos até aproximar o peito do chão." },
  { id: "ex010", name: "Peck deck", muscle: "Peitoral", equipment: "Máquina", instructions: "Ajuste o banco, aproxime os braços à frente do peito e retorne lentamente." },
  { id: "ex011", name: "Puxada frontal aberta", muscle: "Costas", equipment: "Polia", instructions: "Puxe a barra em direção à parte superior do peito, mantendo o tronco estável." },
  { id: "ex012", name: "Puxada frontal neutra", muscle: "Costas", equipment: "Polia", instructions: "Com pegada neutra, leve os cotovelos para baixo e retorne sem balançar o tronco." },
  { id: "ex013", name: "Remada baixa", muscle: "Costas", equipment: "Polia", instructions: "Puxe o pegador em direção ao abdômen, aproximando as escápulas." },
  { id: "ex014", name: "Remada curvada com barra", muscle: "Costas", equipment: "Barra", instructions: "Incline o tronco com coluna neutra e puxe a barra em direção ao abdômen." },
  { id: "ex015", name: "Remada unilateral com halter", muscle: "Costas", equipment: "Halteres", instructions: "Apoie uma mão, puxe o halter em direção ao quadril e controle a descida." },
  { id: "ex016", name: "Remada cavalinho", muscle: "Costas", equipment: "Máquina", instructions: "Puxe o apoio em direção ao tronco, sem arredondar as costas." },
  { id: "ex017", name: "Pullover na polia", muscle: "Costas", equipment: "Polia", instructions: "Com braços quase estendidos, leve a barra até as coxas e retorne controlando." },
  { id: "ex018", name: "Barra fixa", muscle: "Costas", equipment: "Peso corporal", instructions: "Partindo da suspensão, puxe o corpo até o queixo ultrapassar a barra, se possível." },
  { id: "ex019", name: "Levantamento terra", muscle: "Costas", equipment: "Barra", instructions: "Mantenha a coluna neutra, aproxime a barra das pernas e estenda quadris e joelhos." },
  { id: "ex020", name: "Encolhimento com halteres", muscle: "Ombros", equipment: "Halteres", instructions: "Eleve os ombros em direção às orelhas e desça lentamente, sem girá-los." },
  { id: "ex021", name: "Desenvolvimento com halteres", muscle: "Ombros", equipment: "Halteres", instructions: "Empurre os halteres acima da cabeça sem arquear excessivamente a lombar." },
  { id: "ex022", name: "Desenvolvimento com barra", muscle: "Ombros", equipment: "Barra", instructions: "Empurre a barra acima da cabeça mantendo abdômen firme e trajetória controlada." },
  { id: "ex023", name: "Elevação lateral com halteres", muscle: "Ombros", equipment: "Halteres", instructions: "Eleve os braços lateralmente até uma altura confortável, com cotovelos levemente flexionados." },
  { id: "ex024", name: "Elevação lateral na polia", muscle: "Ombros", equipment: "Polia", instructions: "Eleve o braço ao lado do corpo contra a resistência da polia." },
  { id: "ex025", name: "Elevação frontal com halteres", muscle: "Ombros", equipment: "Halteres", instructions: "Eleve os halteres à frente até a altura dos ombros e desça com controle." },
  { id: "ex026", name: "Crucifixo inverso", muscle: "Ombros", equipment: "Máquina", instructions: "Abra os braços para trás, aproximando as escápulas sem impulsionar o tronco." },
  { id: "ex027", name: "Face pull", muscle: "Ombros", equipment: "Polia", instructions: "Puxe a corda em direção ao rosto, mantendo cotovelos elevados e controle." },
  { id: "ex028", name: "Rosca direta com barra", muscle: "Bíceps", equipment: "Barra", instructions: "Flexione os cotovelos levando a barra em direção aos ombros, sem balançar o corpo." },
  { id: "ex029", name: "Rosca alternada com halteres", muscle: "Bíceps", equipment: "Halteres", instructions: "Flexione um cotovelo de cada vez, mantendo o braço próximo ao tronco." },
  { id: "ex030", name: "Rosca martelo", muscle: "Bíceps", equipment: "Halteres", instructions: "Com pegada neutra, flexione os cotovelos sem girar os punhos." },
  { id: "ex031", name: "Rosca concentrada", muscle: "Bíceps", equipment: "Halteres", instructions: "Com o braço apoiado na coxa, flexione o cotovelo e retorne lentamente." },
  { id: "ex032", name: "Rosca Scott", muscle: "Bíceps", equipment: "Máquina", instructions: "Apoie os braços no banco Scott e flexione os cotovelos sem tirar os braços do apoio." },
  { id: "ex033", name: "Rosca na polia baixa", muscle: "Bíceps", equipment: "Polia", instructions: "Flexione os cotovelos puxando a barra ou corda em direção aos ombros." },
  { id: "ex034", name: "Tríceps pulley com barra", muscle: "Tríceps", equipment: "Polia", instructions: "Estenda os cotovelos mantendo-os junto ao tronco." },
  { id: "ex035", name: "Tríceps corda", muscle: "Tríceps", equipment: "Polia", instructions: "Estenda os cotovelos e afaste as pontas da corda ao final do movimento." },
  { id: "ex036", name: "Tríceps testa com barra", muscle: "Tríceps", equipment: "Barra", instructions: "Flexione os cotovelos levando a barra em direção à testa e estenda com controle." },
  { id: "ex037", name: "Tríceps francês com halter", muscle: "Tríceps", equipment: "Halteres", instructions: "Com o peso acima da cabeça, flexione os cotovelos e estenda novamente." },
  { id: "ex038", name: "Mergulho no banco", muscle: "Tríceps", equipment: "Peso corporal", instructions: "Apoie as mãos no banco, flexione os cotovelos e empurre para retornar." },
  { id: "ex039", name: "Coice de tríceps", muscle: "Tríceps", equipment: "Halteres", instructions: "Com tronco inclinado e braço junto ao corpo, estenda o cotovelo para trás." },
  { id: "ex040", name: "Agachamento livre", muscle: "Quadríceps", equipment: "Peso corporal", instructions: "Afaste os pés na largura confortável, flexione quadris e joelhos e retorne empurrando o chão." },
  { id: "ex041", name: "Agachamento com barra", muscle: "Quadríceps", equipment: "Barra", instructions: "Apoie a barra com segurança, desça mantendo o tronco firme e suba sem perder o alinhamento." },
  { id: "ex042", name: "Agachamento goblet", muscle: "Quadríceps", equipment: "Halteres", instructions: "Segure um halter junto ao peito, agache entre os joelhos e retorne." },
  { id: "ex043", name: "Leg press", muscle: "Quadríceps", equipment: "Máquina", instructions: "Desça a plataforma até amplitude confortável e empurre sem travar os joelhos." },
  { id: "ex044", name: "Cadeira extensora", muscle: "Quadríceps", equipment: "Máquina", instructions: "Estenda os joelhos até próximo da extensão completa e retorne lentamente." },
  { id: "ex045", name: "Afundo com halteres", muscle: "Quadríceps", equipment: "Halteres", instructions: "Dê um passo à frente, flexione os joelhos e retorne mantendo equilíbrio." },
  { id: "ex046", name: "Passada caminhando", muscle: "Quadríceps", equipment: "Peso corporal", instructions: "Alterne passadas, descendo com controle e mantendo o tronco estável." },
  { id: "ex047", name: "Agachamento búlgaro", muscle: "Quadríceps", equipment: "Halteres", instructions: "Com o pé traseiro apoiado, flexione o joelho da frente e retorne com controle." },
  { id: "ex048", name: "Cadeira adutora", muscle: "Quadríceps", equipment: "Máquina", instructions: "Aproxime as pernas contra a resistência e retorne lentamente." },
  { id: "ex049", name: "Mesa flexora", muscle: "Posterior de coxa", equipment: "Máquina", instructions: "Flexione os joelhos aproximando os calcanhares dos glúteos e retorne devagar." },
  { id: "ex050", name: "Cadeira flexora", muscle: "Posterior de coxa", equipment: "Máquina", instructions: "Flexione os joelhos contra a resistência e controle a volta." },
  { id: "ex051", name: "Stiff com halteres", muscle: "Posterior de coxa", equipment: "Halteres", instructions: "Leve o quadril para trás com joelhos semiflexionados e coluna neutra; retorne contraindo glúteos." },
  { id: "ex052", name: "Stiff com barra", muscle: "Posterior de coxa", equipment: "Barra", instructions: "Desça a barra próxima às pernas, levando o quadril para trás, e retorne com controle." },
  { id: "ex053", name: "Levantamento terra romeno", muscle: "Posterior de coxa", equipment: "Barra", instructions: "Mantenha a barra próxima ao corpo e movimente principalmente o quadril para trás e para frente." },
  { id: "ex054", name: "Flexão nórdica assistida", muscle: "Posterior de coxa", equipment: "Peso corporal", instructions: "A partir dos joelhos, incline o corpo à frente lentamente, usando apoio para controlar." },
  { id: "ex055", name: "Elevação pélvica", muscle: "Glúteos", equipment: "Peso corporal", instructions: "Eleve o quadril até alinhar tronco e coxas, contraindo os glúteos." },
  { id: "ex056", name: "Elevação pélvica com barra", muscle: "Glúteos", equipment: "Barra", instructions: "Com as costas apoiadas, eleve o quadril e retorne sem hiperestender a lombar." },
  { id: "ex057", name: "Coice de glúteo na polia", muscle: "Glúteos", equipment: "Polia", instructions: "Leve a perna para trás sem girar o quadril e retorne lentamente." },
  { id: "ex058", name: "Abdução de quadril na máquina", muscle: "Glúteos", equipment: "Máquina", instructions: "Afaste os joelhos contra a resistência e retorne com controle." },
  { id: "ex059", name: "Ponte de glúteos unilateral", muscle: "Glúteos", equipment: "Peso corporal", instructions: "Eleve o quadril apoiado em uma perna, mantendo a pelve nivelada." },
  { id: "ex060", name: "Abdução de quadril com elástico", muscle: "Glúteos", equipment: "Elástico", instructions: "Afaste os joelhos ou a perna contra o elástico mantendo o tronco estável." },
  { id: "ex061", name: "Panturrilha em pé", muscle: "Panturrilhas", equipment: "Peso corporal", instructions: "Eleve os calcanhares, faça uma pausa no alto e desça lentamente." },
  { id: "ex062", name: "Panturrilha no leg press", muscle: "Panturrilhas", equipment: "Máquina", instructions: "Empurre a plataforma com a ponta dos pés e permita alongamento controlado na descida." },
  { id: "ex063", name: "Panturrilha sentado", muscle: "Panturrilhas", equipment: "Máquina", instructions: "Eleve os calcanhares contra a resistência e retorne até alongar confortavelmente." },
  { id: "ex064", name: "Abdominal crunch", muscle: "Abdômen", equipment: "Peso corporal", instructions: "Eleve levemente o tronco aproximando costelas e pelve, sem puxar o pescoço." },
  { id: "ex065", name: "Prancha frontal", muscle: "Abdômen", equipment: "Peso corporal", instructions: "Mantenha cotovelos sob os ombros e corpo alinhado, contraindo o abdômen." },
  { id: "ex066", name: "Prancha lateral", muscle: "Abdômen", equipment: "Peso corporal", instructions: "Apoie o antebraço e mantenha o quadril elevado e o corpo alinhado." },
  { id: "ex067", name: "Elevação de joelhos", muscle: "Abdômen", equipment: "Peso corporal", instructions: "Eleve os joelhos em direção ao tronco sem embalar o corpo." },
  { id: "ex068", name: "Abdominal bicicleta", muscle: "Abdômen", equipment: "Peso corporal", instructions: "Alterne a aproximação do cotovelo ao joelho oposto, com movimento controlado." },
  { id: "ex069", name: "Dead bug", muscle: "Abdômen", equipment: "Peso corporal", instructions: "Deitado, estenda braço e perna opostos mantendo a lombar estável." },
  { id: "ex070", name: "Pallof press", muscle: "Abdômen", equipment: "Polia", instructions: "Empurre o pegador à frente resistindo à rotação do tronco." },
  { id: "ex071", name: "Abdominal na polia", muscle: "Abdômen", equipment: "Polia", instructions: "Flexione o tronco aproximando costelas e pelve, sem puxar apenas com os braços." },
  { id: "ex072", name: "Burpee", muscle: "Corpo inteiro", equipment: "Peso corporal", instructions: "Agache, leve os pés para trás, retorne e fique em pé; adapte o impacto à sua condição." },
  { id: "ex073", name: "Mountain climber", muscle: "Corpo inteiro", equipment: "Peso corporal", instructions: "Em posição de prancha, alterne os joelhos em direção ao peito mantendo o tronco estável." },
  { id: "ex074", name: "Swing com kettlebell", muscle: "Corpo inteiro", equipment: "Kettlebell", instructions: "Faça a dobradiça do quadril e impulsione o kettlebell com a extensão dos quadris." },
  { id: "ex075", name: "Agachamento com salto", muscle: "Corpo inteiro", equipment: "Peso corporal", instructions: "Agache e salte de forma controlada; aterrisse suavemente e adapte sem salto se necessário." },
  { id: "ex076", name: "Farmer walk", muscle: "Corpo inteiro", equipment: "Halteres", instructions: "Caminhe com pesos ao lado do corpo, postura ereta e passos controlados." },
  { id: "ex077", name: "Remada alta com barra", muscle: "Ombros", equipment: "Barra", instructions: "Puxe a barra em direção à parte superior do tronco apenas em amplitude confortável." },
  { id: "ex078", name: "Pulldown com braços estendidos", muscle: "Costas", equipment: "Polia", instructions: "Com cotovelos pouco flexionados, leve a barra até as coxas e retorne." },
  { id: "ex079", name: "Remada articulada", muscle: "Costas", equipment: "Máquina", instructions: "Puxe as alças em direção ao tronco, mantendo o peito apoiado quando houver suporte." },
  { id: "ex080", name: "Supino máquina", muscle: "Peitoral", equipment: "Máquina", instructions: "Ajuste o assento e empurre as alças à frente, retornando sem soltar o peso." },
  { id: "ex081", name: "Flexão inclinada", muscle: "Peitoral", equipment: "Peso corporal", instructions: "Apoie as mãos em uma superfície firme elevada e faça flexões mantendo o corpo alinhado." },
  { id: "ex082", name: "Rosca inversa", muscle: "Bíceps", equipment: "Barra", instructions: "Com pegada pronada, flexione os cotovelos sem movimentar os ombros." },
  { id: "ex083", name: "Tríceps coice na polia", muscle: "Tríceps", equipment: "Polia", instructions: "Estenda o cotovelo para trás mantendo o braço estável." },
  { id: "ex084", name: "Agachamento sumô", muscle: "Quadríceps", equipment: "Halteres", instructions: "Adote base mais aberta, flexione quadris e joelhos e retorne mantendo os pés apoiados." },
  { id: "ex085", name: "Step-up", muscle: "Quadríceps", equipment: "Peso corporal", instructions: "Suba em uma plataforma estável usando a perna apoiada e desça com controle." },
  { id: "ex086", name: "Bom dia com barra", muscle: "Posterior de coxa", equipment: "Barra", instructions: "Com barra apoiada com segurança, leve o quadril para trás mantendo a coluna neutra." },
  { id: "ex087", name: "Glute bridge com elástico", muscle: "Glúteos", equipment: "Elástico", instructions: "Com elástico acima dos joelhos, eleve o quadril e mantenha os joelhos alinhados." },
  { id: "ex088", name: "Panturrilha unilateral", muscle: "Panturrilhas", equipment: "Peso corporal", instructions: "Eleve e abaixe um calcanhar por vez, usando apoio para equilíbrio." },
  { id: "ex089", name: "Abdominal reverso", muscle: "Abdômen", equipment: "Peso corporal", instructions: "Eleve o quadril suavemente trazendo os joelhos em direção ao peito." }
];

export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get("q")?.trim().toLocaleLowerCase("pt-BR") || "";
  const muscle = request.nextUrl.searchParams.get("muscle")?.trim() || "";
  const equipment = request.nextUrl.searchParams.get("equipment")?.trim() || "";

  if (q.length === 1) {
    return NextResponse.json({ error: "Informe pelo menos 2 caracteres para pesquisar." }, { status: 400 });
  }

  const normalize = (value: string) =>
    value.normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").toLocaleLowerCase("pt-BR");

  const term = normalize(q);
  const results = exercises.filter((exercise) => {
    const matchesText = [exercise.name, exercise.muscle, exercise.equipment, exercise.instructions]
      .some((value) => normalize(value).includes(term));
    const matchesMuscle = !muscle || muscle === "Todos" || exercise.muscle === muscle;
    const matchesEquipment = !equipment || equipment === "Todos" || exercise.equipment === equipment;
    return matchesText && matchesMuscle && matchesEquipment;
  });

  return NextResponse.json({ results, total: results.length, source: "biblioteca-local-meu-treino" });
}
