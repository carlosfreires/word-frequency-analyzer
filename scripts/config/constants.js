export const STOP_WORDS = [
    // Artigos e Preposições (Essenciais)
    'a','o','as','os','um','uma','uns','umas',
    'ao','aos','à','às',
    'de','do','da','dos','das','dum','duma','duns','dumas',
    'num','numa','nuns','numas',
    'em','no','na','nos','nas',
    'por','pelo','pela','pelos','pelas',
    'para','pra',
    'com','sem','sob','sobre','entre','contra',
    'até','desde','perante','ante',

    // Contrações com demonstrativos
    'daquele','daquela','daqueles','daquelas',
    'naquele','naquela','naqueles','naquelas',
    'àquele','àquela','àqueles','àquelas',

    // Pronomes Pessoais e Possessivos
    'eu','tu','ele','ela','nós','vós','eles','elas',
    'me','te','se','lhe','lhes','nos','vos',
    'mim','ti','si',
    'meu','minha','meus','minhas',
    'teu','tua','teus','tuas',
    'seu','sua','seus','suas',
    'nosso','nossa','nossos','nossas',
    'vosso','vossa','vossos','vossas',
    'dele','dela','deles','delas',

    // Pronomes Demonstrativos e Relativos
    'este','esta','estes','estas','isto',
    'esse','essa','esses','essas','isso',
    'aquele','aquela','aqueles','aquelas','aquilo',
    'que','quem','qual','quais','cujo','cuja','cujos','cujas','onde',

    // Conjunções
    'e','mas','ou','nem',
    'pois','porque','porquanto',
    'contudo','todavia','entretanto',
    'logo','portanto',

    // Advérbios e palavras funcionais
    'já','ainda','também','mais','menos',
    'muito','pouco','tanto','tão','quão',
    'apenas','somente',
    'mesmo','mesma','mesmos','mesmas',
    'quando','como','sempre','nunca','talvez',
    'bem','mal','assim','aliás','inclusive',
    'basicamente','realmente','praticamente',

    // Verbos Auxiliares e de Ligação
    'ser','sendo','sido','sou','é','somos','são',
    'era','éramos','eram',
    'fui','foi','fomos','foram',
    'fora','foras',
    'será','serão','seria','seriam',    
    'estar','estando','estado',
    'estou','está','estamos','estão',
    'estava','estávamos','estavam',
    'estive','esteve','estivemos','estiveram',  
    'ter','tendo','tido',
    'tenho','tem','temos','têm',
    'tinha','tínhamos','tinham',
    'tive','teve','tivemos','tiveram',  
    'haver','havendo','havido',
    'há','havia','houve','houveram',

    // Verbos funcionais (suporte)
    'fazer','faz','fazem','feito',
    'poder','pode','podem','podia',
    'dever','deve','devem',
    'ir','vou','vai','vamos','vão',
    
    // Discurso / coloquial (PT-BR moderno)
    'tipo','né','cara','gente',
    'coisa','coisas','algo','alguém'
];

export const EXAMPLE_TEXT = `As máquinas devoram o resto de sol que entra pela fresta do telhado. O suor ferve no couro das operárias que se amontoam no galpão, onde o barulho é um chicote constante. Não há tempo para o cansaço, apenas para o movimento repetitivo que alimenta o monstro de ferro e o lucro do patrão.

Mas no silêncio dos olhares trocados entre um tear e outro, nasce uma consciência que as paredes da fábrica não podem conter. É a força que vem da lama, do cortiço, da fome que não se cala mais. A solidariedade é o combustível de uma revolução que ferve nas veias, transformando a dor em punho cerrado.

Eles dizem que somos peças, mas somos o próprio motor da história. Quando as mãos que constroem tudo decidem parar, o mundo deles estanca. A liberdade não é uma esmola, é um território que se conquista com o corpo e com a coragem de quem nada tem a perder, a não ser as suas próprias correntes.

Sob o céu cinzento da metrópole, o amanhã é desenhado em vermelho. Não haverá paz enquanto houver exploração. A nossa voz, multiplicada por mil, é o grito que derruba os muros da indiferença e anuncia um novo tempo, onde a vida finalmente pertencerá a quem a produz.`

export const DEFAULT_MAX_WORDS = 50;
export const MIN_WORDS = 10;
export const MAX_WORDS = 100;