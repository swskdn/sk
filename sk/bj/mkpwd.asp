<%@ Language="VBScript" Codepage="65001" %>
<%
Response.CodePage = 65001
Response.Charset = "utf-8"

Dim pwd, arr, i, c, jsLine
pwd = Trim(Request.Form("pwd"))
jsLine = ""

If pwd <> "" Then
    arr = ""
    For i = 1 To Len(pwd)
        c = Asc(Mid(pwd, i, 1)) Xor 7
        If arr <> "" Then arr = arr & ","
        arr = arr & c
    Next
    jsLine = "const _k = [" & arr & "].map(function(c){ return String.fromCharCode(c ^ 7); }).join('');"
End If
%>
<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>密码混淆代码生成器</title>
<style>
*{box-sizing:border-box;margin:0;padding:0;}
body{
    min-height:100vh;
    display:flex;align-items:center;justify-content:center;
    background:linear-gradient(135deg,#667eea 0%,#764ba2 100%);
    font-family:system-ui,-apple-system,"Microsoft YaHei",sans-serif;
    padding:20px;
}
.card{
    width:100%;max-width:560px;
    background:#fff;border-radius:18px;
    padding:36px 32px;
    box-shadow:0 20px 50px rgba(0,0,0,.25);
}
.icon{font-size:40px;text-align:center;}
h2{text-align:center;color:#222;margin:10px 0 6px;font-size:22px;}
.sub{text-align:center;color:#999;font-size:13px;margin-bottom:26px;}
label{display:block;font-size:14px;color:#555;margin-bottom:8px;font-weight:600;}
.row{display:flex;gap:10px;}
input[type=text]{
    flex:1;padding:12px 16px;font-size:16px;
    border:1.5px solid #e0e3eb;border-radius:10px;outline:none;
    transition:.2s;
}
input[type=text]:focus{border-color:#667eea;box-shadow:0 0 0 3px rgba(102,126,234,.15);}
button.gen{
    padding:12px 22px;font-size:15px;font-weight:600;cursor:pointer;
    border:none;border-radius:10px;color:#fff;white-space:nowrap;
    background:linear-gradient(135deg,#667eea,#764ba2);
    transition:.2s;box-shadow:0 4px 12px rgba(102,126,234,.35);
}
button.gen:hover{transform:translateY(-1px);box-shadow:0 6px 16px rgba(102,126,234,.45);}
.result{margin-top:26px;display:none;}
.result.show{display:block;}
.result-label{font-size:13px;color:#888;margin-bottom:8px;display:flex;justify-content:space-between;align-items:center;}
.copy-btn{
    font-size:12px;padding:4px 12px;border-radius:999px;cursor:pointer;
    border:1px solid #667eea;color:#667eea;background:#fff;transition:.2s;
}
.copy-btn:hover{background:#667eea;color:#fff;}
pre{
    background:#1e1e2e;color:#a6e3a1;
    padding:16px;border-radius:10px;font-size:13px;line-height:1.6;
    overflow-x:auto;white-space:pre-wrap;word-break:break-all;
    font-family:Consolas,Monaco,monospace;
}
.tip{margin-top:18px;font-size:12px;color:#aaa;line-height:1.7;
    background:#f7f8fc;border-radius:8px;padding:10px 12px;}
.toast{
    position:fixed;top:24px;left:50%;transform:translateX(-50%) translateY(-20px);
    background:#333;color:#fff;padding:10px 22px;border-radius:999px;font-size:14px;
    opacity:0;pointer-events:none;transition:.3s;
}
.toast.show{opacity:1;transform:translateX(-50%) translateY(0);}
</style>
</head>
<body>
<div class="card">
    <div class="icon">🔐</div>
    <h2>密码混淆代码生成器</h2>
    <div class="sub">输入明文密码，生成可直接粘贴到列表页的 JS 代码</div>

    <form method="post" id="pwdForm">
        <label for="pwd">要混淆的密码</label>
        <div class="row">
            <input type="text" id="pwd" name="pwd" placeholder="例如 8888"
                   value="<%=Server.HTMLEncode(pwd)%>" autofocus>
            <button type="submit" class="gen">生成</button>
        </div>
    </form>

    <% If jsLine <> "" Then %>
    <div class="result show" id="resultBox">
        <div class="result-label">
            <span>生成结果（复制替换 setting.js 文件中原 const _k 那一行）</span>
            <button type="button" class="copy-btn" onclick="copyCode()">一键复制</button>
        </div>
        <pre id="code"><%=Server.HTMLEncode(jsLine)%></pre>
    </div>
    <% Else %>
    <div class="tip">
        提示：生成的代码只是把密码做简单异或混淆，避免在源码里直接看到明文，<b>不能替代真正的服务端登录验证</b>。
    </div>
    <% End If %>
</div>

<div class="toast" id="toast">已复制到剪贴板</div>

<script>
function copyCode(){
    var text = document.getElementById('code').innerText;
    function ok(){
        var t = document.getElementById('toast');
        t.classList.add('show');
        setTimeout(function(){ t.classList.remove('show'); }, 1800);
    }
    if(navigator.clipboard && navigator.clipboard.writeText){
        navigator.clipboard.writeText(text).then(ok).catch(fallback);
    }else{
        fallback();
    }
    function fallback(){
        var ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        try{ document.execCommand('copy'); ok(); }catch(e){}
        document.body.removeChild(ta);
    }
}
// 输入框回车直接提交（form 默认已支持，这里聚焦后保持光标在末尾）
window.addEventListener('load', function(){
    var inp = document.getElementById('pwd');
    if(inp && inp.value){ inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
});
</script>
</body>
</html>
