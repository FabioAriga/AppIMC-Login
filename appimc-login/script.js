import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-analytics.js";
import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword, sendPasswordResetEmail } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyByOAIKMsjGfNdTrjnPMI-6eOAT27izyLo",
  authDomain: "appimc-fbb0c.firebaseapp.com",
  projectId: "appimc-fbb0c",
  storageBucket: "appimc-fbb0c.firebasestorage.app",
  messagingSenderId: "271494355473",
  appId: "1:271494355473:web:4605aff850760c13842fb0",
  measurementId: "G-GN7HGTSP0M"
};

const app = initializeApp(firebaseConfig);
try { getAnalytics(app); } catch (_) { }
const auth = getAuth(app);

function mensagemLogin(text, isSuccess = true, details = "", onClose = null, fecharAuto = 0) {
    const overlay = document.getElementById('message');
    overlay.innerHTML = `
        <div class="modal">
            <div class="title" style="color:${isSuccess ? 'green' : 'crimson'}">${isSuccess ? 'Sucesso' : 'Erro'}</div>
            <div class="details1" style="margin-bottom:8px">${text}</div>
            ${details ? `<div class="details2">${details}</div>` : ''}
            <div style="text-align:right">
                <button class="btnMessage">OK</button>
            </div>
        </div>
    `;
    overlay.classList.add('active');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    function fechar() {
        overlay.classList.remove('active');
        overlay.innerHTML = '';
        overlay.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        if (typeof onClose === 'function') onClose();
    }
    const btnMessage = overlay.querySelector('.btnMessage');
    if (btnMessage) btnMessage.addEventListener('click', fechar, { once: true });
    if (fecharAuto && fecharAuto > 0) {
        setTimeout(fechar, fecharAuto);
    }
}

function login() {
    var email = document.getElementById("email").value;
    var senha = document.getElementById("senha").value;

    signInWithEmailAndPassword(auth, email, senha)
        .then((userCredential) => {
            const user = userCredential.user;
            mensagemLogin("Login efetuado com sucesso.", true, "", () => mostrarTela("telacalculadora"), 2000);
        })
        .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            mensagemLogin("Não foi possível efetuar o login.", false, `${errorCode} — ${errorMessage}`);
        });
}

function cadastrar() {
    var email = document.getElementById("emailcadastro").value;
    var senha = document.getElementById("senhacadastro").value;

    createUserWithEmailAndPassword(auth, email, senha)
        .then((userCredential) => {
            const user = userCredential.user;
            mensagemLogin("Cadastro efetuado com sucesso.", true, "", () => mostrarTela("telalogin"), 2000);
        })
        .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            mensagemLogin("Não foi possível efetuar o cadastro.", false, `${errorCode} — ${errorMessage}`);
        });
}

function redefinirSenha() {
    var email = document.getElementById("email") ? document.getElementById("email").value : "";
    if (!email) {
        mensagemLogin("Informe o e-mail para redefinição.", false);
        return;
    }
    sendPasswordResetEmail(auth, email)
        .then(() => {
            mensagemLogin("E-mail de redefinição enviado. Verifique sua caixa de entrada, SPAM ou Lixo Eletrônico.", true);
        })
        .catch((error) => {
            mensagemLogin("Não foi possível enviar o e-mail de redefinição.", false, `${error.code} — ${error.message}`);
        });
}

function mostrarSenha(fieldId, btnElem) {
    const ionInput = document.getElementById(fieldId);
    if (!ionInput) return;
    ionInput.getInputElement().then(inputEl => {
        if (!inputEl) return;
        if (inputEl.type === 'password') {
            inputEl.type = 'text';
            if (btnElem) btnElem.textContent = 'Ocultar';
        } else {
            inputEl.type = 'password';
            if (btnElem) btnElem.textContent = 'Mostrar';
        }
    }).catch(() => {});
}

function mostrarTela(idTela) {
    document.querySelectorAll(".tela").forEach(tela => {
        tela.classList.remove("ativa");
    })
    document.getElementById(idTela).classList.add("ativa");
}

function calcularIMC() {
    var nome = document.getElementById("nome").value;
    var idade = document.getElementById("idade").value;
    var peso = document.getElementById("peso").value;
    var altura = document.getElementById("altura").value;
    var sexo = document.getElementById("sexo").value;
    if(!nome || !idade || !peso || !altura || !sexo) {
        document.getElementById("mensagem").textContent = "Preencha todos os campos.";
        return;
    }
    var imc = 0;
    imc = peso / (altura * altura);
    document.getElementById("imc").innerHTML = 'IMC = <span id="valor-imc">' + imc.toFixed(2) + '</span>';
    var mens = nome + ", ";
    var img = "";
    if(imc < 18.5){
        var ganhar = 0;
        ganhar = (18.5 - imc) * (altura * altura);
        img = "Abaixo.jpg"
        mens += " você precisa ganhar " + ganhar.toFixed(2) + " Kg para atingir o peso ideal.";
        document.getElementById("valor-imc").style.color = "lightblue";
    }
    else if(imc >= 18.5 && imc < 25){
        img = "Ideal.jpg"
        mens += " você está com o peso ideal.";
        document.getElementById("valor-imc").style.color = "green";
    }
    else if(imc >=25){
        var perder = 0;
        perder = (imc - 25) * (altura * altura);
        mens += " você precisa perder " + perder.toFixed(2) + " Kg para atingir o peso ideal.";
        if(imc >= 25 && imc < 30){
            img = "Acima1.jpg"
            document.getElementById("valor-imc").style.color = "yellow";
        }  
        else if(imc >= 30 && imc < 40){
            img = "Acima2.jpg"
            document.getElementById("valor-imc").style.color = "orange";
        }   
        else if(imc >= 40){
            img = "Acima3.jpg"
            document.getElementById("valor-imc").style.color = "red";
        }   
    }
    if(sexo === "feminino") {
        mens += " Mulheres tendem a acumular mais gordura corporal, então é importante observar a distribuição da gordura.";
    }
    else if(sexo === "masculino") {
        mens += " Homens geralmente têm mais massa muscular, por isso, o IMC pode não refletir a gordura corporal de forma tão precisa.";
    }
    if(idade >= 60) {
        mens += " Lembre-se, a perda de massa muscular com a idade pode afetar a interpretação do IMC.";
    }
    document.getElementById("medida").src = img;
    document.getElementById("mensagem").textContent = mens;
}

window.login = login;
window.cadastrar = cadastrar;
window.redefinirSenha = redefinirSenha;
window.mostrarSenha = mostrarSenha;
window.mostrarTela = mostrarTela;
window.calcularIMC = calcularIMC;