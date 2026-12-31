// Offline Android build for Windows with JDK 17 and SDK 35
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const {execFileSync}=require('node:child_process');
process.chdir(__dirname);
const sdk=[process.env.ANDROID_HOME,process.env.ANDROID_SDK_ROOT,path.join(os.homedir(),'AppData/Local/Android/Sdk')]
 .find(p=>p&&fs.existsSync(path.join(p,'platforms/android-35/android.jar')));
if(!sdk)throw Error('Android SDK platform 35 gerekli.');
const bt=path.join(sdk,'build-tools/35.0.0');
function run(tool,...args){execFileSync(tool,args,{stdio:'inherit',windowsHide:true});}
fs.mkdirSync('build',{recursive:true});
const tmp=fs.mkdtempSync('build/stylo-');
const apk='build/StilDanismani.apk';
for(const dir of ['assets','res/xml','res/drawable','classes','dex']) fs.mkdirSync(tmp+'/'+dir,{recursive:true});
for(const file of ['vton.js','outfits.js','pins.js','looks-ui.js','looks.css','index.html','detay.html','bridge.js','ui.css','stylo.js','fit.js','app.js','style.css']) fs.copyFileSync(file,tmp+'/assets/'+file);
fs.copyFileSync('network_security_config.xml',tmp+'/res/xml/network_security_config.xml');
fs.copyFileSync('icon.xml',tmp+'/res/drawable/icon.xml');
const jar=tmp+'/android.jar';
fs.copyFileSync(path.join(sdk,'platforms/android-35/android.jar'),jar);
run(bt+'/aapt2.exe','compile','--dir',tmp+'/res','-o',tmp+'/res.zip');
run(bt+'/aapt2.exe','link','-I',jar,'--manifest','AndroidManifest.xml','-A',tmp+'/assets','-o',tmp+'/app.apk',tmp+'/res.zip');
run('javac','-encoding','UTF-8','--release','8','-classpath',jar,'-d',tmp+'/classes','Main.java','TryOnBridge.java');
run('jar','cf',tmp+'/classes.jar','-C',tmp+'/classes','.');
run('java','-cp',bt+'/lib/d8.jar','com.android.tools.r8.D8','--lib',jar,'--min-api','26','--output',tmp+'/dex',tmp+'/classes.jar');
run('jar','uf',tmp+'/app.apk','-C',tmp+'/dex','classes.dex');
run(bt+'/zipalign.exe','-f','4',tmp+'/app.apk',tmp+'/aligned.apk');
const key=path.join(os.homedir(),'.android','debug.keystore');
if(!fs.existsSync(key)){
 fs.mkdirSync(path.dirname(key),{recursive:true});
 run('keytool','-genkeypair','-keystore',key,'-storepass','android','-keypass','android','-alias','androiddebugkey','-keyalg','RSA','-keysize','2048','-validity','10000','-dname','CN=Android Debug,O=Android,C=US');
}
const signer=bt+'/lib/apksigner.jar';
run('java','-jar',signer,'sign','--ks',key,'--ks-pass','pass:android','--ks-key-alias','androiddebugkey','--out',apk,tmp+'/aligned.apk');
run('java','-jar',signer,'verify','--verbose',apk);
run(bt+'/zipalign.exe','-c','4',apk);
fs.unlinkSync(jar);
console.log(path.resolve(apk));
