package com.shijie.mathsteps2027;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.webkit.JsPromptResult;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import android.graphics.Color;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

public class MainActivity extends Activity {
    private WebView webView;
    private static final int OPEN = 41, SAVE = 42;
    private ValueCallback<Uri[]> pendingOpen;
    private String pendingSave;

    private final WebChromeClient files = new WebChromeClient() {
        @Override public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> cb,
                                                  FileChooserParams params) {
            if (pendingOpen != null) return false;
            pendingOpen = cb;
            Intent pick = new Intent(Intent.ACTION_OPEN_DOCUMENT);
            pick.addCategory(Intent.CATEGORY_OPENABLE).setType("application/json");
            try { startActivityForResult(pick, OPEN); }
            catch (RuntimeException e) { pendingOpen = null; return false; }
            return true;
        }
        // Only the bundled document can request a user-confirmed JSON export.
        @Override public boolean onJsPrompt(WebView view, String url, String message,
                                             String data, JsPromptResult result) {
            if (!url.startsWith("file:///android_asset/index.html") ||
                !"shijie:export".equals(message) || data == null ||
                data.length() > 4194304 || pendingSave != null) return false;
            pendingSave = data;
            Intent save = new Intent(Intent.ACTION_CREATE_DOCUMENT);
            save.addCategory(Intent.CATEGORY_OPENABLE).setType("application/json");
            save.putExtra(Intent.EXTRA_TITLE, "ShiJie-" + System.currentTimeMillis() + ".json");
            try { startActivityForResult(save, SAVE); result.confirm("ok"); }
            catch (RuntimeException e) { pendingSave = null; result.cancel(); }
            return true;
        }
    };

    @Override protected void onActivityResult(int request, int status, Intent result) {
        super.onActivityResult(request, status, result);
        Uri uri = status == RESULT_OK && result != null ? result.getData() : null;
        if (request == OPEN && pendingOpen != null) {
            pendingOpen.onReceiveValue(uri == null ? null : new Uri[]{uri});
            pendingOpen = null;
        } else if (request == SAVE && pendingSave != null) {
            String text = pendingSave;
            pendingSave = null;
            if (uri == null) return;
            try (OutputStream stream = getContentResolver().openOutputStream(uri, "wt")) {
                stream.write(text.getBytes(StandardCharsets.UTF_8));
                Toast.makeText(this, "已导出进度", Toast.LENGTH_SHORT).show();
            } catch (Exception e) {
                Toast.makeText(this, "导出失败，请重试", Toast.LENGTH_LONG).show();
            }
        }
    }
    private long lastBackTime = 0;

    @SuppressLint({"SetJavaScriptEnabled", "Deprecation"})
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        webView = new WebView(this);
        webView.setBackgroundColor(Color.parseColor("#f7f8f4"));
        webView.setLayerType(View.LAYER_TYPE_HARDWARE, null);
        webView.setOverScrollMode(View.OVER_SCROLL_NEVER);

        WebSettings s = webView.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setAllowFileAccess(true);
        s.setAllowContentAccess(true);
        s.setAllowFileAccessFromFileURLs(true);
        s.setAllowUniversalAccessFromFileURLs(false);
        s.setUserAgentString(s.getUserAgentString() + " ShiJieOffline/1");
        s.setUseWideViewPort(true);
        s.setLoadWithOverviewMode(true);
        s.setSupportZoom(false);
        s.setBuiltInZoomControls(false);
        s.setDisplayZoomControls(false);
        s.setTextZoom(100);
        s.setMediaPlaybackRequiresUserGesture(false);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            s.setSafeBrowsingEnabled(false);
        }

        webView.setWebChromeClient(files);
        webView.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                String url = request.getUrl().toString();
                if (url.startsWith("file://")) {
                    return false;
                }
                return true;
            }
        });

        setContentView(webView);

        if (savedInstanceState != null) {
            webView.restoreState(savedInstanceState);
        } else {
            webView.loadUrl("file:///android_asset/index.html");
        }
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        super.onSaveInstanceState(outState);
        if (webView != null) {
            webView.saveState(outState);
        }
    }

    @Override
    public void onBackPressed() {
        if (webView == null) {
            super.onBackPressed();
            return;
        }
        String js = "(function(){var b=document.querySelector('.visual-panel.expanded .visual-bar button')||document.querySelector('.trial header button');if(b){b.click();return 'lesson';}if(location.hash&&location.hash!=='#home'){location.hash='#home';return 'hash';}return 'home';})()";
        webView.evaluateJavascript(js, new ValueCallback<String>() {
            @Override
            public void onReceiveValue(String value) {
                if (value != null && (value.contains("lesson") || value.contains("hash"))) {
                    return;
                }
                if (webView.canGoBack()) {
                    webView.goBack();
                    return;
                }
                long now = System.currentTimeMillis();
                if (now - lastBackTime < 2000) {
                    finish();
                } else {
                    lastBackTime = now;
                    Toast.makeText(MainActivity.this, "再按一次退出拾阶数学", Toast.LENGTH_SHORT).show();
                }
            }
        });
    }

    @Override
    protected void onDestroy() {
        if (webView != null) {
            webView.destroy();
        }
        super.onDestroy();
    }
}
