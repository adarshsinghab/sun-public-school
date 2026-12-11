Add-Type -AssemblyName System.Drawing
$dir = "d:\Sun Public School\Sun Scroll\public\assets\images\album"
Get-ChildItem "$dir\*.jpg" | Sort-Object Name | ForEach-Object {
    try {
        $img = [System.Drawing.Image]::FromFile($_.FullName)
        Write-Host ("{0}: {1}x{2} ({3} KB)" -f $_.Name, $img.Width, $img.Height, [math]::Round($_.Length/1KB))
        $img.Dispose()
    } catch {
        Write-Host ("{0}: ERROR reading image" -f $_.Name)
    }
}
