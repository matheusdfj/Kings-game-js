var onGame = false;

var timer;

function map_generation(){

    if(onGame){
        
        return -1;

    }

    onGame = true;


    var rows = document.querySelector('input[name="map_size"]:checked').value;
    var values = new Array(rows);
    var i;
    var done = true;

    // Preenche Array com números de 1 a Rows

    for(i = 0; i < rows; i++){

        values[i] = i + 1;

    }

    // Coloca os números de forma aleatória

    do{

        done = true;
    
        for (i = rows - 1; i > 0; i--) {

            const j = Math.floor(Math.random() * (i + 1));
            [values[i], values[j]] = [values[j], values[i]];

        }

        for(i = 1; i < rows; i++){

            if((values[i] - values[i-1] <= 1 && values[i] - values[i-1] >= - 1) || (values[i] - values[i+1] <= 1 && values[i] - values[i+1] >= - 1)){

                done = false;

            }

        }

    }while(done == false);

    done = false;

    var matriz = Array.from({ length: rows }, () => Array(rows).fill(0));
    var j;

    for(i = 0; i < rows; i++){

        for(j = 0; j < rows; j++){

            if(values[i] == j + 1){

                matriz[i][j] = values[i];

            }else{

                matriz[i][j] = 0;

            }

        }

    }

    var div_size = (document.getElementById("game_div").offsetWidth) / rows;

    var newRow;

    var div_id = 1;

    for(i = 0; i < rows; i++){

        newRow = document.createElement('div');
        newRow.className = 'rows';
        newRow.style.width = div_size * rows + 'px';
        newRow.style.height = div_size + 'px';

        for(j = 0; j < rows; j++){

            var novaDiv = document.createElement('div');
            novaDiv.style.width = div_size + 'px';
            novaDiv.style.height = div_size + 'px';
            var kingImg = document.createElement('img');
            var xImg = document.createElement('img');
            kingImg.className = 'kingImg';
            kingImg.src = "blank.png";
            xImg.className = 'xImg';
            novaDiv.appendChild(xImg);
            novaDiv.appendChild(kingImg);
            novaDiv.appendChild(xImg);
            novaDiv.id = div_id.toString();
            novaDiv.onclick = function() {
                selectKing(this.id, rows);
              };
            div_id++;

        if(matriz[i][j] != 0){

            novaDiv.classList.add('kings');
            novaDiv.style.backgroundColor = `#${Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0')}`;

            novaDiv.classList.add(novaDiv.style.backgroundColor.toString().replace(/\s+/g, '').replace("rgb(", "color").replace(')', '').replace(',', '').replace(',', ''));
            

        }else{

            novaDiv.classList.add('blocks');
            novaDiv.style.backgroundColor = 'rgb(255, 255, 255)';

        }

        newRow.appendChild(novaDiv);
        

        }

        document.getElementById("game_div").appendChild(newRow);

    }

    var game_blocks = document.querySelectorAll('.kings, .blocks');

    var game_block;
    var game_block_id;

    var k = 0;

    do{

        if(game_blocks[k].style.backgroundColor != "rgb(255, 255, 255)"){

            game_block_id = Number(game_blocks[k].id) + Number(randomRowValue(rows, findCase(rows, Number(game_blocks[k].id))));

            game_block = document.getElementById(game_block_id.toString());

            if(game_block.style.backgroundColor == "rgb(255, 255, 255)"){

                game_block.style.backgroundColor = game_blocks[k].style.backgroundColor;
                game_block.classList.add(game_block.style.backgroundColor.toString().replace(/\s+/g, '').replace("rgb(", "color").replace(')', '').replace(',', '').replace(',', ''));


            }
        }

        k += 1;

        if(k == rows * rows){

            k = 0;

        }

    }while(verifyBlank(rows));

    timer = setInterval(() => {
        timer++;
        document.getElementById("timer").textContent = timer;
    }, 1000);


}

function randomRowValue(row, caso){

    var test = false;
    var r;
    do{
    r = Math.floor(Math.random()* 4);
    switch(r){
        case 0:
            r = -row;
            break;
        case 1:
            r = -1;
            break;

        case 2:
            r = 1;
            break;
        case 3:
            r = row;
            break;

    }

    switch(caso){
        case 1:
            // i = 0 j = 0
            if(r > 0){

                test = true;

            }
            break;
        case 2:
            // i = 0 j != 0 and row
            if(r >= -1){
                
                test = true;

            }
            break;
        case 3:
            // i = 0 j = row
            if(r >= -1 && r != 1){

                test = true;

            }
            break;
        case 4:
            // i = row j = 0
            if(r != -1){

                test = true;

            }
            break;
        case 5:
            // i = row j != 0 and row
                test = true;
            break;
        case 6:
            // i = row j = row
            if(r != 1){

                test = true;

            }
            break;
        case 7:
            // i != 0 and row j = 0
            if(r <= 1 && r != -1){

                test = true;

            }
            break;
        case 8:
            // i != 0 and row j = row
            if(r != row){

                test = true;

            }
            break;
        case 9:
            if(r <= -1){

                test = true;

            }
            
            break;

    }

    }while(test == false);

    return Number(r);

}

function findCase(row, id){

    var i, j;

    if(id % row == 0){

        j = 2;

    }else if(id % row == 1){

        j = 0;

    }else{

        j = 1;

    }

    if(id <= row){

        i = 0;

    }else if(id > (row * (row - 1))){

        i = 2;

    }else{

        i = 1;

    }

    switch(i){
        case 0:
            switch(j){
                case 0:
                    return 1;
                case 1:
                    return 2;
                case 2: 
                    return 3;
            }
        case 1:
            switch(j){
                case 0:
                    return 4;
                case 1:
                    return 5;
                case 2: 
                    return 6;
            }
        case 2:
            switch(j){
                case 0:
                    return 7;
                case 1:
                    return 8;
                case 2: 
                    return 9;
            }
    }

}

function verifyBlank(rows){

    var p = 0;

    var lookup_blocks = document.querySelectorAll('.kings, .blocks');

    for(p = 0; p < rows * rows; p++){

        if(lookup_blocks[p].style.backgroundColor == 'rgb(255, 255, 255)'){

            return true;

        }

    }

    return false;

}

function selectKing(id_div, row){

    if(!onGame){

        return -1;

    }
    var clicked = document.getElementById(id_div);

    var lc = Number(id_div) / row;
    var l = Math.ceil(lc);
    var c = (Number(id_div) - 1) % row + 1;
    
        if(clicked.querySelector('.kingImg').src.endsWith("king.png")){
            clicked.querySelector('.kingImg').src = "blank.png";
        }else{
            clicked.querySelector('.kingImg').src = "king.png";

        }

        xMarking(row, id_div);

}

function xMarking(row, id_div){

    var y = 0;
    var lc;
    var l;
    var c;
    row = Number(row);
    id_div = Number(id_div);
    var cont = 0;
    var kings = document.querySelectorAll('.kings, .blocks');
    // Reseta os erros

    for(y = 0; y < row * row; y++){

        kings[y].querySelector('.xImg').src = "blank.png";

    }

    for (y = 0; y < row * row; y++){

        lc = Number(kings[y].id) / row;
        l = Math.ceil(lc);
        c = Number((Number(kings[y].id) - 1) % row + 1);
        
    // Por Linha

        for (var z = 1 + row * (l - 1); z <= l * row; z++){

            var p = document.getElementById(z.toString());
            if(p.querySelector('.kingImg').src.endsWith("king.png")){

                cont += 1;

            }

        }
        if(cont > 1){

            for (var z = 1 + row * (l - 1); z <= l * row; z++){

                var p = document.getElementById(z.toString());
                
                p.querySelector('.xImg').src = "redx.png";
    
            }
            cont = 0;

        }else{

            cont = 0;

        }

    // Por Coluna

    for (var z = c; z <= c + (row * (row - 1)); z += row){

        var p = document.getElementById(z.toString());
        if(p.querySelector('.kingImg').src.endsWith("king.png")){

            cont += 1;

        }
    }
    if(cont > 1){
        for (var z = c; z <= c + (row * (row - 1)); z += row){

            var p = document.getElementById(z.toString());
            
            p.querySelector('.xImg').src = "redx.png";

        }
        cont = 0;

    }else{

        cont = 0;

    }

    // Em Volta

    if(document.getElementById((y + 1).toString()).querySelector('.kingImg').src.endsWith("king.png")){

        var t = [(-row) - 1, -row, (-row) + 1, - 1, 1, row - 1, row, row + 1];

        for(z = 0; z < t.length; z++){

            if(y + 1 + t[z] > 0 && y + 1 + t[z] <= row * row){

                switch(findCase(row, (y + 1).toString())){

                    case 1:
                        if(t[z] > 0 && t[z] != row - 1){

                            if(document.getElementById(y + 1 + t[z]).querySelector('.kingImg').src.endsWith("king.png")){

                                document.getElementById((y + 1).toString()).querySelector('.xImg').src = "redx.png";
                                document.getElementById(y + 1 + t[z]).querySelector('.xImg').src = "redx.png";
            
                            }
                        }
                        break;
                    case 2:
                        if(t[z] > 0 || t[z] == -1){

                            if(document.getElementById(y + 1 + t[z]).querySelector('.kingImg').src.endsWith("king.png")){

                                document.getElementById((y + 1).toString()).querySelector('.xImg').src = "redx.png";
                                document.getElementById(y + 1 + t[z]).querySelector('.xImg').src = "redx.png";
            
                            }
                        }
                        break;
                    case 3:
                        if(t[z] == -1 || t[z] == row - 1 ||t[z] == row){

                            if(document.getElementById(y + 1 + t[z]).querySelector('.kingImg').src.endsWith("king.png")){

                                document.getElementById((y + 1).toString()).querySelector('.xImg').src = "redx.png";
                                document.getElementById(y + 1 + t[z]).querySelector('.xImg').src = "redx.png";
            
                            }

                        }
                        break;
                    case 4:
                    if(t[z] != -row - 1 && t[z] != -1 && t[z] != row - 1){

                        if(document.getElementById(y + 1 + t[z]).querySelector('.kingImg').src.endsWith("king.png")){

                            document.getElementById((y + 1).toString()).querySelector('.xImg').src = "redx.png";
                            document.getElementById(y + 1 + t[z]).querySelector('.xImg').src = "redx.png";
        
                        }

                    }
                    break;
                    case 5:
                        if(document.getElementById(y + 1 + t[z]).querySelector('.kingImg').src.endsWith("king.png")){

                            document.getElementById((y + 1).toString()).querySelector('.xImg').src = "redx.png";
                            document.getElementById(y + 1 + t[z]).querySelector('.xImg').src = "redx.png";
        
                    }
                    break;

                    case 6:
                        if(t[z] != - row + 1 && t[z] != 1 && t[z] != row + 1){

                            if(document.getElementById(y + 1 + t[z]).querySelector('.kingImg').src.endsWith("king.png")){

                                document.getElementById((y + 1).toString()).querySelector('.xImg').src = "redx.png";
                                document.getElementById(y + 1 + t[z]).querySelector('.xImg').src = "redx.png";
            
                            }
                            

                        }
                        break;
                        case 7:
                            if(t[z] <= 1 && t[z] != -1 && t[z] != - row - 1){
    
                                if(document.getElementById(y + 1 + t[z]).querySelector('.kingImg').src.endsWith("king.png")){
    
                                    document.getElementById((y + 1).toString()).querySelector('.xImg').src = "redx.png";
                                    document.getElementById(y + 1 + t[z]).querySelector('.xImg').src = "redx.png";
                
                                }
    
                        }
                        break;
                        case 8:
                            if(t[z] <= 1){
    
                                if(document.getElementById(y + 1 + t[z]).querySelector('.kingImg').src.endsWith("king.png")){
    
                                    document.getElementById((y + 1).toString()).querySelector('.xImg').src = "redx.png";
                                    document.getElementById(y + 1 + t[z]).querySelector('.xImg').src = "redx.png";
                
                                }
    
                        }
                        break;
                        case 9:
                            if(t[z] == -1 || t[z] == - row || t[z] == - row - 1){
    
                                if(document.getElementById(y + 1 + t[z]).querySelector('.kingImg').src.endsWith("king.png")){
    
                                    document.getElementById((y + 1).toString()).querySelector('.xImg').src = "redx.png";
                                    document.getElementById(y + 1 + t[z]).querySelector('.xImg').src = "redx.png";
                
                                }
    
                        }
                        break;

                }

                }

            }


        }

    // Por Conjunto de cores
        
    var h = kings[y].style.backgroundColor.toString().replace(/\s+/g, '').replace("rgb(", "color").replace(')', '').replace(',', '').replace(',', '');
    
    var v = document.getElementById("game_div").querySelectorAll(`.${h}`);

    for(z = 0; z < v.length; z++){

        if(v[z].querySelector('.kingImg').src.endsWith("king.png")){

            cont += 1;

        }

    }
    if(cont > 1){

        for(z = 0; z < v.length; z++){

            v[z].querySelector('.xImg').src = "redx.png";

        }
        

    }

    cont = 0;
        
    }

    console.log(winCheck(row));

}

function winCheck(row){

    if(!onGame){

        return -1;

    }

    var erros = document.querySelectorAll('.xImg');

    var e;
    var contador = 0;

    for(e = 0; e < erros.length; e++){

        if(erros[e].src.endsWith("redx.png")){

            return false;

        }

    }

    var reis = document.querySelectorAll('.kingImg');

    for(e = 0; e < reis.length; e++){

        if(reis[e].src.endsWith("king.png")){

            contador++;

        }

    }

    if(contador == row){

        return winGame();

    }

    return false;

}

function winGame(){

    var winText = document.createElement('p');
    winText.textContent = "Parabéns, você venceu! " + timer + " segundos utilizados.";

    winText.style.fontSize = 20 + 'px';

    document.getElementById("main_div").appendChild(winText);

    document.getElementById("timer").remove();

}