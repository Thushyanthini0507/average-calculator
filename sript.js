 function avarage() {
                const n1 = parseFloat(document.getElementById("num1").value);
                const msg = document.getElementById('number1');

                const n2 = parseFloat(document.getElementById("num2").value);
                const n3 = parseFloat(document.getElementById("num3").value);
                const n4 = parseFloat(document.getElementById("num4").value);

                const add = (n1 + n2 + n3 + n4);
                const result = (add / 4).toFixed();
                document.getElementById("display").innerHTML = result;
            };

            function cle() {
                document.getElementById("num1").value = " ";
                document.getElementById("num2").value = " ";
                document.getElementById("num3").value = " ";
                document.getElementById("num4").value = " ";
            };

            function out() {
                document.getElementById("number1").innerText=``
            }