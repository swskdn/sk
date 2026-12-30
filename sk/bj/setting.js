const _k = [52,55,49].map(function(c){ return String.fromCharCode(c ^ 7); }).join('');





function checkPwd(){
  const pwd = document.getElementById('pwdInput').value.trim();
  if(pwd === _k){
    document.getElementById('lockWrap').style.display = 'none';
    document.getElementById('contentWrap').style.display = 'block';
  }else{
    document.getElementById('tip').innerText = '密码错误，请重新输入';
  }
}


function toggleCat(id){var el=document.getElementById(id);if(!el)return;el.style.display=(el.style.display==='block')?'none':'block';}

//保留你原来的高亮函数，不动
function highlightText(text,kw){if(!kw)return text;var lowerText=text.toLowerCase();var lowerKw=kw.toLowerCase();var pos=lowerText.indexOf(lowerKw);if(pos===-1)return text;var safeKw=text.substr(pos,kw.length);return text.split(safeKw).join('<mark>'+safeKw+'</mark>');}

//重写doSearch
function doSearch(){
    var kw=document.getElementById('searchInput').value.trim();
    var treeWrap=document.querySelector('.tree');
    var resultBox=document.getElementById('resultList');

    if(kw===''){
        treeWrap.style.display='';
        resultBox.innerHTML='';
        return;
    }
    treeWrap.style.display='none';
    resultBox.innerHTML='';
    var goodsList = document.querySelectorAll('.tree .goods');
    var foundCount = 0;

    goodsList.forEach(function(goodsItem){
        // 把当前goods + 后续连续price收集为一组
        var group = [goodsItem];
        var nextNode = goodsItem.nextElementSibling;
        while(nextNode){
            if(nextNode.classList.contains('price')){
                group.push(nextNode);
                nextNode = nextNode.nextElementSibling;
            }else{
                break;
            }
        }
        // 拼接本组全部文本，判断是否匹配关键词
        var allGroupText = '';
        group.forEach(function(n){
            allGroupText += (n.textContent || '') + "\n";
        });
        if(allGroupText.toLowerCase().indexOf(kw.toLowerCase()) >=0 ){
            foundCount ++;
            var wrapDiv = document.createElement('div');
            wrapDiv.className = 'search-item';
            var htmlBuf = '';
            group.forEach(function(node){
                //使用node.innerHTML，保留├──🏷️符号，再做高亮
                htmlBuf += '<div class="'+ node.className +'">'+ highlightText(node.innerHTML, kw)+'</div>';
            });
            wrapDiv.innerHTML = htmlBuf;
            resultBox.appendChild(wrapDiv);
        }
    });

    if(foundCount===0){
        resultBox.innerHTML='<div style="color:#888;padding:5px">没有找到匹配商品</div>';
    }
}

function clearSearch(){
    document.getElementById('searchInput').value='';
    doSearch();
}
