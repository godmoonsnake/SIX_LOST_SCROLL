using System;
using System.Diagnostics;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Drawing.Text;
using System.IO;
using System.Reflection;
using System.Windows.Forms;
[assembly:AssemblyTitle("The Six Lost Scrolls Launchpad")]
[assembly:AssemblyProduct("The Six Lost Scrolls")]
[assembly:AssemblyVersion("1.0.0.0")]
public sealed class Launchpad : Form {
    const string Title="The Six Lost Scrolls";
    static readonly Color Gold=Color.FromArgb(255,207,122);
    static readonly Color Ink=Color.FromArgb(9,33,39);
    readonly CheckBox windowed=new CheckBox();
    readonly Label status=new Label();
    readonly string root=AppDomain.CurrentDomain.BaseDirectory;
    public static ProcessStartInfo GameStart(string folder,bool windowedMode){
        return BuildStart(folder,windowedMode,false);
    }
    public static ProcessStartInfo BuildStart(string folder,bool windowedMode,bool tour){
        string dir=Path.Combine(folder,"Game");
        foreach(string file in new[]{"SixLostScrolls.exe","resources/app.asar","resources/chotu/rank.cjs","resources/chotu/model/openvino_model.bin","icudtl.dat","locales/en-US.pak"}){
            if(!File.Exists(Path.Combine(dir,file)))throw new FileNotFoundException("Please extract the entire ZIP first. Keep the Game folder next to the launchpad.\n\nMissing file  •  "+file);
        }
        var info=new ProcessStartInfo(Path.Combine(dir,"SixLostScrolls.exe"));
        info.WorkingDirectory=dir;
        info.UseShellExecute=false;
        info.Arguments="\"--user-data-dir="+Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"Leathmind",tour?"ScrollsJudgeR5":"Part11Review")+"\"";
        info.EnvironmentVariables["SCROLLS_LOCAL_HINTS"]="1";
        info.EnvironmentVariables["SCROLLS_TOUR"]=tour?"1":"0";
        info.EnvironmentVariables["SCROLLS_PROOF_OFFLINE"]="1";
        info.EnvironmentVariables["SCROLLS_WINDOWED"]=windowedMode?"1":"0";
        return info;
    }
    public static Bitmap Backdrop(){
        var bmp=new Bitmap(800,450);
        using(var g=Graphics.FromImage(bmp))
        using(var stream=typeof(Launchpad).Assembly.GetManifestResourceStream("Courtyard"))
        using(var image=Image.FromStream(stream))
        using(var shade=new LinearGradientBrush(new Rectangle(0,0,800,450),Ink,Color.Transparent,0f)){
            g.InterpolationMode=InterpolationMode.HighQualityBicubic;
            g.DrawImage(image,147,0,800,450);
            shade.InterpolationColors=new ColorBlend{Colors=new[]{Ink,Color.FromArgb(248,Ink),Color.FromArgb(209,Ink),Color.FromArgb(15,Ink),Color.FromArgb(12,Ink)},Positions=new[]{0f,.23f,.38f,.62f,1f}};
            g.FillRectangle(shade,0,0,800,450);
            g.TextRenderingHint=TextRenderingHint.AntiAliasGridFit;
            using(var gold=new SolidBrush(Gold))
            using(var cream=new SolidBrush(Color.FromArgb(255,246,220)))
            using(var brand=new Font("Segoe UI",12,FontStyle.Bold,GraphicsUnit.Pixel))
            using(var title=new Font("Georgia",46,FontStyle.Bold,GraphicsUnit.Pixel)){
                g.DrawString("L E A T H M I N D     /     N A L A N D A",brand,gold,43,44);
                g.DrawString("The Six",title,cream,38,78);
                g.DrawString("Lost Scrolls",title,cream,38,129);
                g.DrawLine(new Pen(Gold),47,205,301,205);
            }
        }
        return bmp;
    }
    Button MakeButton(string text,int top,bool primary){
        var b=new Button{Text=text,Size=new Size(255,44),Location=new Point(47,top),FlatStyle=FlatStyle.Flat,BackColor=primary?Gold:Ink,ForeColor=primary?Ink:Gold,Font=new Font("Segoe UI",11,FontStyle.Bold),Cursor=Cursors.Hand};
        b.FlatAppearance.BorderColor=Gold;
        b.FlatAppearance.MouseOverBackColor=primary?Color.FromArgb(255,225,161):Color.FromArgb(25,61,65);
        Controls.Add(b);return b;
    }
    void Shortcut(){
        try{
            GameStart(root,false);
            var path=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.DesktopDirectory),Title+" - Nalanda.lnk");
            if(File.Exists(path)){status.Text="A desktop shortcut already exists.";return;}
            dynamic shell=Activator.CreateInstance(Type.GetTypeFromProgID("WScript.Shell"));
            dynamic link=shell.CreateShortcut(path);
            link.TargetPath=Application.ExecutablePath;
            link.WorkingDirectory=root;
            link.IconLocation=Application.ExecutablePath+",0";
            link.Save();
            status.Text="Desktop shortcut created.";
        }catch(Exception ex){MessageBox.Show(this,ex.Message,Title);}
    }
    Launchpad(){
        Text=Title+"  |  Launchpad";
        AutoScaleMode=AutoScaleMode.None;
        ClientSize=new Size(800,450);StartPosition=FormStartPosition.CenterScreen;
        FormBorderStyle=FormBorderStyle.FixedSingle;MaximizeBox=false;
        Icon=Icon.ExtractAssociatedIcon(Application.ExecutablePath);
        BackColor=Ink;BackgroundImage=Backdrop();DoubleBuffered=true;
        var play=MakeButton("Play game",217,true);
        AcceptButton=play;
        play.Click+=delegate{
            try{play.Enabled=false;Process.Start(GameStart(root,windowed.Checked));Close();}
            catch(Exception ex){play.Enabled=true;MessageBox.Show(this,ex.Message,Title,MessageBoxButtons.OK,MessageBoxIcon.Warning);}
        };
        MakeButton("Explore AI Experience",268,false).Click+=delegate{
            try{
                var info=BuildStart(root,windowed.Checked,true);
                Process.Start(info);Close();
            }catch(Exception ex){MessageBox.Show(this,ex.Message,Title,MessageBoxButtons.OK,MessageBoxIcon.Warning);}
        };
        MakeButton("Create desktop shortcut",319,false).Click+=delegate{Shortcut();};
        windowed.Text="Start in windowed mode";windowed.AutoSize=true;
        windowed.Location=new Point(48,370);windowed.ForeColor=Color.Cornsilk;windowed.BackColor=Color.Transparent;windowed.Font=new Font("Segoe UI",10);
        Controls.Add(windowed);
        status.SetBounds(44,394,330,32);status.ForeColor=Gold;status.BackColor=Color.Transparent;
        status.Font=new Font("Segoe UI",9);status.Text="F11 switches between windowed and fullscreen.";
        Controls.Add(status);
    }
    [STAThread] public static void Main(){
        Application.EnableVisualStyles();
        Application.SetCompatibleTextRenderingDefault(false);
        Application.Run(new Launchpad());
    }
}
