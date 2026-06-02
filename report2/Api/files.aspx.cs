using System;
using System.IO;
using System.Web.Script.Serialization;

public partial class Files : System.Web.UI.Page
{
    protected void Page_Load(object sender, EventArgs e)
    {
        Response.ContentType = "application/json";

       

         string rootFolder = Server.MapPath("~/reports");

        var serializer = new JavaScriptSerializer();

        var result = new System.Collections.Generic.List<object>();

        string[] groups = Directory.GetDirectories(rootFolder);

        foreach (string group in groups)
        {
            string groupName = Path.GetFileName(group);

            string[] files = Directory.GetFiles(group);

            var fileList = new System.Collections.Generic.List<object>();

            foreach (string file in files)
            {
                FileInfo info = new FileInfo(file);

                fileList.Add(new
                {
                    name = info.Name,
                    size = (info.Length / 1024.0).ToString("0.00") + " KB",
                    date = info.LastWriteTime.ToString("dd-MM-yyyy HH:mm:ss"),
                    type = info.Extension.Replace(".", "").ToUpper(),
                    path = "reports/" + groupName + "/" + info.Name
                });
            }

            result.Add(new
            {
                group = groupName,
                files = fileList
            });
        }

        Response.Write(serializer.Serialize(result));
    }
}