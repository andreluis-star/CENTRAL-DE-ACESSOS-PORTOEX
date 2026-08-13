/* ============================================================
   CONFIGURAÇÃO DO FIREBASE — Central de Acessos Portoex
   ============================================================
   Cole aqui os dados do SEU projeto Firebase.
   Onde encontrar: Firebase Console > Ícone de engrenagem >
   Configurações do projeto > Geral > seus apps > SDK setup and configuration.

   ATENÇÃO: o campo "databaseURL" às vezes NÃO vem junto no snippet
   padrão de configuração. Pegue ele em:
   Firebase Console > Realtime Database > topo da página
   (algo como "https://SEU-PROJETO-default-rtdb.firebaseio.com").
   ============================================================ */

const firebaseConfig = {
  apiKey: "COLE_AQUI",
  authDomain: "COLE_AQUI",
  databaseURL: "COLE_AQUI",
  projectId: "COLE_AQUI",
  storageBucket: "COLE_AQUI",
  messagingSenderId: "COLE_AQUI",
  appId: "COLE_AQUI"
};

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

/* Tudo desta ferramenta fica isolado dentro do nó "centralAcessos"
   para não colidir com dados de outros sistemas que já usam este
   mesmo projeto Firebase. */
const dbRoot = firebase.database().ref("centralAcessos");
const usersRef = dbRoot.child("users");
const guiasRef = dbRoot.child("guias");
