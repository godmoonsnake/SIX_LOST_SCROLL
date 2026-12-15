Add-Type -AssemblyName System.Runtime.WindowsRuntime
$type=[Windows.Media.SpeechSynthesis.SpeechSynthesizer,Windows.Media.SpeechSynthesis,ContentType=WindowsRuntime]
$voice=$type::new()
$voice.Voice=$type::AllVoices | Where-Object DisplayName -eq 'Microsoft George'
$words="Good. Let her do the work."
$op=$voice.SynthesizeTextToStreamAsync($words)
$method=[System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1'} | Select-Object -First 1
$task=$method.MakeGenericMethod([Windows.Media.SpeechSynthesis.SpeechSynthesisStream,Windows.Media.SpeechSynthesis,ContentType=WindowsRuntime]).Invoke($null,@($op))
$stream=[System.IO.WindowsRuntimeStreamExtensions]::AsStreamForRead($task.Result)
$wav=[IO.File]::Create((Join-Path $pwd 'test-results/radio.wav'))
$stream.CopyTo($wav)
$wav.Dispose()
$stream.Dispose()
$voice.Dispose()
