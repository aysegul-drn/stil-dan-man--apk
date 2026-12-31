package com.styloai.stil;

import android.webkit.JavascriptInterface;
import android.webkit.WebView;
import android.util.Base64;
import java.io.*;
import java.net.*;
import java.nio.charset.StandardCharsets;
import java.util.concurrent.atomic.AtomicBoolean;
import java.util.UUID;
import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import java.security.MessageDigest;
import org.json.JSONObject;

// The only destination is adb reverse tcp:8765 tcp:8765. No remote WebView content.
public final class TryOnBridge {
    private final WebView web;
    private final AtomicBoolean busy = new AtomicBoolean();
    private volatile HttpURLConnection current;
    private volatile boolean closed;
    TryOnBridge(WebView web){this.web=web;}
    void close(){closed=true;HttpURLConnection c=current;if(c!=null)c.disconnect();}
    private HttpURLConnection open(String path) throws IOException {
        HttpURLConnection c=(HttpURLConnection)new URL("http://127.0.0.1:8765/"+path).openConnection(Proxy.NO_PROXY);
        current=c;
        c.setConnectTimeout(6000);
        c.setReadTimeout(600000);
        c.setInstanceFollowRedirects(false);
        c.setUseCaches(false);
        return c;
    }
    private void finish(int id,int code,String data){
        web.post(()->{if(!closed)web.evaluateJavascript("window.receiveTryon && receiveTryon("+id+","+code+","+JSONObject.quote(data)+")",null);});
    }
    private void send(int id,String key,String body){
        int code=0;
        String result="";
        try{
            String challenge=UUID.randomUUID().toString();
            HttpURLConnection check=open("pair/"+challenge);
            check.setReadTimeout(8000);
            String proof=check.getHeaderField("X-Stylo-Proof");
            check.disconnect();
            if(proof==null)throw new IOException();
            Mac mac=Mac.getInstance("HmacSHA256");
            mac.init(new SecretKeySpec(key.getBytes(StandardCharsets.UTF_8),"HmacSHA256"));
            if(!MessageDigest.isEqual(mac.doFinal(challenge.getBytes(StandardCharsets.UTF_8)),Base64.decode(proof,Base64.DEFAULT))){
                code=401;return;
            }
            if(closed)return;
            HttpURLConnection c=open("tryon");
            c.setRequestMethod("POST");c.setDoOutput(true);
            c.setRequestProperty("Authorization","Bearer "+key);
            c.setRequestProperty("Content-Type","application/json");
            byte[] bytes=body.getBytes(StandardCharsets.UTF_8);
            c.setFixedLengthStreamingMode(bytes.length);
            try(OutputStream o=c.getOutputStream()){o.write(bytes);}
            code=c.getResponseCode();
            if(code!=200)return;
            if(!"image/jpeg".equals(c.getContentType()))throw new IOException();
            ByteArrayOutputStream out=new ByteArrayOutputStream();
            try(InputStream in=c.getInputStream()){
                byte[] block=new byte[16384];int n;
                while((n=in.read(block))!=-1){
                    if(out.size()+n>4194304)throw new IOException();
                    out.write(block,0,n);
                }
            }
            result="data:image/jpeg;base64,"+Base64.encodeToString(out.toByteArray(),Base64.NO_WRAP);
        }catch(Exception ex){code=0;}
        finally{
            if(current!=null)current.disconnect();
            current=null;busy.set(false);finish(id,code,result);
        }
    }
    @JavascriptInterface public void generate(int id,String key,String body){
        if(closed||key==null||!key.matches("[a-f0-9]{16}")||body==null||body.length()>8388608){finish(id,422,"");return;}
        if(!busy.compareAndSet(false,true)){finish(id,429,"");return;}
        new Thread(()->send(id,key,body),"Stylo-VTON").start();
    }
}
