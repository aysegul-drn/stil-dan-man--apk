package com.styloai.stil;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.view.View;
import android.webkit.*;
import android.widget.FrameLayout;
import org.json.JSONObject;
import java.io.*;

public class Main extends Activity {
    WebView web;
    String pending;
    boolean ready;
    static final String HOME="https://appassets.androidplatform.net/index.html";

    public void onCreate(Bundle state) {
        super.onCreate(state);
        FrameLayout root=new FrameLayout(this);
        root.setBackgroundColor(0xfffaf9f6);
        root.setFitsSystemWindows(true);
        getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR);
        web=new WebView(this);
        web.setWebChromeClient(new WebChromeClient());
        root.addView(web);
        setContentView(root);
        WebSettings cfg=web.getSettings();
        cfg.setJavaScriptEnabled(true);
        cfg.setDomStorageEnabled(true);
        cfg.setAllowFileAccess(false);
        cfg.setAllowContentAccess(false);
        cfg.setBlockNetworkLoads(true);
        web.setWebViewClient(new WebViewClient(){
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request){
                Uri u=request.getUrl();
                String path=u.getPath();
                if("appassets.androidplatform.net".equals(u.getHost()) && path!=null &&
                    path.matches("/(index[.]html|app[.]js|fit[.]js|style[.]css)")){
                    String type=path.endsWith(".css")?"text/css":path.endsWith(".js")?"application/javascript":"text/html";
                    try {return new WebResourceResponse(type,"UTF-8",getAssets().open(path.substring(1)));}
                    catch(IOException ignored){}
                }
                return new WebResourceResponse("text/plain","UTF-8",new ByteArrayInputStream(new byte[0]));
            }
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request){
                Uri u=request.getUrl();
                if(request.hasGesture() && "https".equals(u.getScheme()) && !HOME.equals(u.toString())){
                    try {startActivity(new Intent(Intent.ACTION_VIEW,u));}
                    catch(android.content.ActivityNotFoundException ignored){}
                }
                return true;
            }
            public void onPageFinished(WebView view,String url){ready=HOME.equals(url); deliver();}
        });
        if(state==null) receive(getIntent());
        web.loadUrl(HOME);
    }
    protected void onNewIntent(Intent intent){super.onNewIntent(intent); receive(intent);}
    void receive(Intent i){
        if(Intent.ACTION_SEND.equals(i.getAction())){
            String value=i.getStringExtra(Intent.EXTRA_TEXT);
            if(value!=null){pending=value.substring(0,Math.min(value.length(),4096));deliver();}
        }
    }
    void deliver(){
        if(ready && pending!=null){
            web.evaluateJavascript("shareProduct("+JSONObject.quote(pending)+")",null);
            pending=null;
        }
    }
    public void onBackPressed(){
        web.evaluateJavascript("window.backTab ? backTab() : false",v->{if(!"true".equals(v)) finish();});
    }
}

