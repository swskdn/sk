<%@ Language="VBScript" Codepage="65001" %>
<!-- #include file="../../web/conn.asp" -->
<%
Response.Buffer = True
Response.CodePage = 65001
Response.Charset = "utf-8"

Dim savePath, stm
savePath = Server.MapPath("index.html")
Set stm = Server.CreateObject("ADODB.Stream")
stm.Type = 2
stm.Charset = "utf-8"
stm.Open

Sub W(s)
    stm.WriteText s & vbCrLf
End Sub
Function H(v)
    H = Server.HTMLEncode(v & "")
End Function
Function Pad2(n)
    If n < 10 Then Pad2 = "0" & n Else Pad2 = CStr(n)
End Function

Dim bodyContent
bodyContent = ""
bodyContent = bodyContent & "<div class=""search-box"">"
bodyContent = bodyContent & "<input type=""text"" id=""searchInput"" placeholder=""搜索商品 / 批号 / 价格..."" oninput=""doSearch()"">"
bodyContent = bodyContent & "<button type=""button"" onclick=""clearSearch()"">清除</button>"
bodyContent = bodyContent & "</div>"
bodyContent = bodyContent & "<div>更新日期："&now()&"</div>"
bodyContent = bodyContent & "<div id=""resultList""></div>"
bodyContent = bodyContent & "<div class=""tree"">"

Dim rs_skdn, sql, i1, cid
Set rs_skdn = Server.CreateObject("ADODB.RecordSet")
sql = "select * from goods where goods_parent=0 order by goods_paixu"
rs_skdn.Open sql, conn, 1, 1
i1 = 0
Do While Not rs_skdn.EOF
    i1 = i1 + 1
    cid = "cat_" & rs_skdn("id")
    bodyContent = bodyContent & "<div class=""cat1"" onclick=""toggleCat('" & cid & "')"">📁" & Pad2(i1) & "、" & H(rs_skdn("goods_name")) & "</div>"
    bodyContent = bodyContent & "<div id=""" & cid & """ class=""sub"">"

    Dim rs_skdn2, sql2, i2
    i2 = 0
    Set rs_skdn2 = Server.CreateObject("ADODB.RecordSet")
    sql2 = "select * from goods where goods_parent=" & rs_skdn("id") & " order by goods_paixu"
    rs_skdn2.Open sql2, conn, 1, 1
    Do While Not rs_skdn2.EOF
        i2 = i2 + 1
        bodyContent = bodyContent & "<div class=""cat2"">├─📁 " & Pad2(i2) & "、<a href=""../public/print_produits_goods_diy.asp?otable=produits_goods&parent_id=" & rs_skdn2("id") & """ target=""_blank"">" & H(rs_skdn2("goods_name")) & "</a></div>"

        Dim rs_skdn3, sql3
        Set rs_skdn3 = Server.CreateObject("ADODB.RecordSet")
        sql3 = "select * from goods where goods_parent=" & rs_skdn2("id") & " order by goods_paixu"
        rs_skdn3.Open sql3, conn, 1, 1
        Do While Not rs_skdn3.EOF
            ''bodyContent = bodyContent & "<div class=""goods"">├──🏷️ " & H(rs_skdn3("goods_name")) & " / " & H(rs_skdn3("goods_sell3")) & "</div>"

            Dim rs_skdn4, sql4,i4
            i4=0
            Set rs_skdn4 = Server.CreateObject("ADODB.RecordSet")
            sql4 = "select * from produits_des where goods_id=" & rs_skdn3("id")
            rs_skdn4.Open sql4, conn, 1, 1
            Do While Not rs_skdn4.EOF
	i4=i4+1
	if i4=1 then bodyContent = bodyContent & "<div class=""goods"">├──🏷️ " & H(rs_skdn3("goods_name")) & " / " & H(rs_skdn3("goods_sell3")) & "</div>"
                bodyContent = bodyContent & "<div class=""price"">├────💰️ " & H(rs_skdn4("des_pihao")) & " / " & H(rs_skdn4("des_price")) & " / " & H(rs_skdn4("des_number")) & "</div>"
                rs_skdn4.MoveNext
            Loop
            rs_skdn4.Close:Set rs_skdn4=Nothing
            rs_skdn3.MoveNext
        Loop
        rs_skdn3.Close:Set rs_skdn3=Nothing
        rs_skdn2.MoveNext
    Loop
    rs_skdn2.Close:Set rs_skdn2=Nothing
    bodyContent = bodyContent & "</div>"
    rs_skdn.MoveNext
Loop
rs_skdn.Close:Set rs_skdn=Nothing
bodyContent = bodyContent & "</div>"

W "<!DOCTYPE html>"
W "<html lang=""zh-CN"">"
W "<head>"
W "<meta charset=""utf-8"">"
W "<title>舒客电脑库存报价</title>"
W "<style>"
W "*{box-sizing:border-box;margin:0;padding:0;font-family:system-ui,sans-serif;}"
W "body{font-size:26px;line-height:1.8;padding:20px;background:#f7f8fa;color:#222;}"
W ".cat1{cursor:pointer;font-weight:bold;color:#222;padding:6px 4px;transition:0.2s;}"
W ".cat1:hover{color:#c00;background:#fff2f2;border-radius:6px;}"
W ".sub{display:none;margin-left:14px;}"
W ".cat2{margin-left:10px;padding:3px 0;}"
W ".goods{margin-left:10px;padding:3px 0;}"
W ".price{margin-left:10px;color:#555;padding:3px 0;}"
W "a{text-decoration:none;color:#0052cc;}"
W "a:hover{text-decoration:underline;}"
W ".search-box{margin:14px 0;display:flex;gap:8px;align-items:center;flex-wrap:wrap;}"
W "#searchInput{width:320px;max-width:100%;padding:10px 14px;font-size:25px;border:1px solid #dcdfe6;border-radius:999px;outline:none;transition:0.2s;box-shadow:0 1px 2px #00000008;}"
W "#searchInput:focus{border-color:#409eff;box-shadow:0 0 0 3px rgba(64,159,255,0.15);}"
W ".search-box button{padding:10px 18px;font-size:25px;cursor:pointer;border:none;border-radius:999px;background:#409eff;color:#fff;transition:0.2s;box-shadow:0 2px 6px rgba(64,159,255,0.25);}"
W ".search-box button:hover{background:#337ecc;}"
W "mark{background:#ffd700;color:#000;padding:0 2px;border-radius:2px;}"
W "#resultList{margin-top:12px;background:#fff;padding:12px;border-radius:10px;box-shadow:0 2px 8px #00000008;}"
W ".search-item{padding:4px 0;}"
W "#lockWrap{max-width:420px;margin:80px auto 0;background:#fff;padding:30px;border-radius:16px;box-shadow:0 4px 16px rgba(0,0,0,0.1);text-align:center;}"
W "#lockWrap h3{margin-bottom:18px;color:#333;}"
W "#pwdInput{width:100%;padding:11px 14px;font-size:25px;border:1px solid #dcdfe6;border-radius:999px;outline:none;transition:0.2s;}"
W "#pwdInput:focus{border-color:#409eff;box-shadow:0 0 0 3px rgba(64,159,255,0.15);}"
W "#lockWrap button{margin-top:14px;padding:10px 24px;font-size:25px;border:none;border-radius:999px;background:#409eff;color:#fff;cursor:pointer;transition:0.2s;box-shadow:0 2px 6px rgba(64,159,255,0.25);}"
W "#lockWrap button:hover{background:#337ecc;}"
W "#tip{margin-top:12px;color:#e53935;font-size:24px;min-height:20px;}"
W "#contentWrap{display:none;}"
W ".tree{background:#fff;padding:16px;border-radius:10px;box-shadow:0 2px 8px #00000008;}"
W "</style>"
W "</head>"
W "<body>"
W "<div id=""lockWrap"">"
W "<h3>请输入访问密码</h3>"
W "<input type=""password"" id=""pwdInput"" autofocus onkeydown=""if(event.key==='Enter') checkPwd()"">"
W "<button onclick=""checkPwd()"">确认进入</button>"
W "<div id=""tip""></div>"
W "</div>"
W "<div id=""contentWrap"">" & bodyContent & "</div><script src=setting.js></script>"
W "</body>"
W "</html>"

stm.SaveToFile savePath, 2
stm.Close
Set stm = Nothing
conn.Close : Set conn = Nothing
Response.Write "<div style='margin:20px;font-size:26px;'>✅ 生成完成！</div>"
Response.Write "<div style='margin:20px;font-size:26px;'>✅ 密码修改：<a href=mkpwd.asp target=_blank>mkpwd.asp</a></div>"
Response.Write "<div style='margin:20px;font-size:26px;'>✅ 查看效果：<a href=index.html target=_blank>index.html</a></div>"
%>
