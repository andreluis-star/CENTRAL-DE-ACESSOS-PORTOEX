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
  apiKey: "AIzaSyDxIlEv6_47DR-S9nBujDertUznajAhl1A",
  authDomain: "centraldeacessos-f0517.firebaseapp.com",
  databaseURL: "https://centraldeacessos-f0517-default-rtdb.firebaseio.com",
  projectId: "centraldeacessos-f0517",
  storageBucket: "centraldeacessos-f0517.firebasestorage.app",
  messagingSenderId: "755840057717",
  appId: "1:755840057717:web:0e1178a350b574c2bed33c",
  measurementId: "G-M6RTBJ96XR"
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
