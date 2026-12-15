using System;
using System.IO;
using System.Reflection;
using System.Drawing;
using System.Windows.Forms;
using System.Diagnostics;
class CheckLaunch {
 [STAThread] public static void Main(string[] args) {
    Application.EnableVisualStyles();
    string dir=Path.GetFullPath(args[0]);
    Type t=Assembly.LoadFrom(Path.Combine(dir,"Launchpad.exe")).GetType("Launchpad");
    foreach(bool windowed in new[]{true,false}){
        var launch=(ProcessStartInfo)t.GetMethod("GameStart").Invoke(null,new object[]{dir,windowed});
        Console.WriteLine(launch.FileName+" "+launch.Arguments);
        var judge=(ProcessStartInfo)t.GetMethod("BuildStart").Invoke(null,new object[]{dir,windowed,true});
        if(!judge.Arguments.Contains("ScrollsJudgeR5") || judge.EnvironmentVariables["SCROLLS_TOUR"]!="1" || launch.EnvironmentVariables["SCROLLS_TOUR"]!="0" || !launch.Arguments.Contains("Part11Review"))throw new Exception("Tour profile not isolated");
        if(launch.EnvironmentVariables["SCROLLS_WINDOWED"]!=(windowed?"1":"0") || launch.EnvironmentVariables["SCROLLS_PROOF_OFFLINE"]!="1" || launch.EnvironmentVariables["SCROLLS_LOCAL_HINTS"]!="1" || !File.Exists(launch.FileName))throw new Exception("Incorrect path or settings");
    }
    using(var form=(Form)Activator.CreateInstance(t,true))
    using(var image=new Bitmap(form.Width,form.Height)){
        foreach(Control c in form.Controls){var handle=c.Handle;}
        form.DrawToBitmap(image,new Rectangle(0,0,form.Width,form.Height));
        var inset=form.RectangleToScreen(form.ClientRectangle);
        foreach(Control c in form.Controls){
            c.DrawToBitmap(image,new Rectangle(inset.X-form.Left+c.Left,inset.Y-form.Top+c.Top,c.Width,c.Height));
        }
        image.Save("NalandaSource/launcher-preview.png",System.Drawing.Imaging.ImageFormat.Png);
        foreach(Control c in form.Controls)Console.WriteLine(c.Text);
    }
 }
}
