$Hso = New-Object Net.HttpListener
$Hso.Prefixes.Add("http://localhost:8080/")
$Hso.Start()

Write-Host "Server started at http://localhost:8080/"
Write-Host "Press Ctrl+C to stop the server..."

$SiteRoot = $PSScriptRoot

While ($Hso.IsListening) {
    $HC = $Hso.GetContext()
    $HRes = $HC.Response
    $HReq = $HC.Request
    
    $RequestedFile = $HReq.Url.LocalPath
    if ($RequestedFile -eq "/") { $RequestedFile = "/index.html" }
    $FilePath = Join-Path $SiteRoot $RequestedFile.TrimStart("/")
    
    Write-Host "Requested: $RequestedFile"
    
    if (Test-Path $FilePath -PathType Leaf) {
        try {
            $contentType = "text/html"
            if ($FilePath -match "\.js$") {
                $contentType = "application/javascript"
            } elseif ($FilePath -match "\.css$") {
                $contentType = "text/css"
            } elseif ($FilePath -match "\.(jpg|jpeg|png|gif)$") {
                $contentType = "image/$($matches[1])"
            }
            
            $buffer = [System.IO.File]::ReadAllBytes($FilePath)
            $HRes.ContentType = $contentType
            $HRes.ContentLength64 = $buffer.Length
            $HRes.OutputStream.Write($buffer, 0, $buffer.Length)
        } catch {
            Write-Host "Error serving file: $_"
            $HRes.StatusCode = 500
        }
    } else {
        $HRes.StatusCode = 404
        $NotFoundHtml = "<html><body><h1>404 - Not Found</h1><p>The requested file was not found.</p></body></html>"
        $buffer = [System.Text.Encoding]::UTF8.GetBytes($NotFoundHtml)
        $HRes.ContentType = "text/html"
        $HRes.ContentLength64 = $buffer.Length
        $HRes.OutputStream.Write($buffer, 0, $buffer.Length)
    }
    
    $HRes.Close()
}

$Hso.Stop()
