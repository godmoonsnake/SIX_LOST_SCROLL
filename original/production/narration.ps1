Add-Type -AssemblyName System.Runtime.WindowsRuntime
$type=[Windows.Media.SpeechSynthesis.SpeechSynthesizer,Windows.Media.SpeechSynthesis,ContentType=WindowsRuntime]
$voice=$type::new()
$voice.Voice=$type::AllVoices | Where-Object DisplayName -eq 'Microsoft Ravi'
$words="Meera, if you're hearing this, they've found me. The six scrolls of Nalanda are real. Together, they lead to the Last Library. A man called the Collector wants it. You cannot let him have it. Follow the journal. I'm sorry, my dear."
$op=$voice.SynthesizeTextToStreamAsync($words)
$method=[System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1'} | Select-Object -First 1
$task=$method.MakeGenericMethod([Windows.Media.SpeechSynthesis.SpeechSynthesisStream,Windows.Media.SpeechSynthesis,ContentType=WindowsRuntime]).Invoke($null,@($op))
$stream=[System.IO.WindowsRuntimeStreamExtensions]::AsStreamForRead($task.Result)
$wav=[IO.File]::Create((Join-Path $pwd 'art-direction/hampi/dadu-temp.wav'))
$stream.CopyTo($wav)
$wav.Dispose()
$stream.Dispose()
$voice.Dispose()
$words | Set-Content -Encoding utf8 assets/hampi/dadu.txt
