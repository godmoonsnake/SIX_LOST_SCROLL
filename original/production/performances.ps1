$ErrorActionPreference="Stop"
Add-Type -AssemblyName System.Runtime.WindowsRuntime
$type=[Windows.Media.SpeechSynthesis.SpeechSynthesizer,Windows.Media.SpeechSynthesis,ContentType=WindowsRuntime]
$method=[System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.IsGenericMethod -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1'} | Select-Object -First 1
function Export-SpeechLine($name,$actor,$words,$pitch,$rate){
  $s=$type::new()
  $s.Voice=$type::AllVoices|Where-Object DisplayName -eq "Microsoft $actor"
  $language=$s.Voice.Language
  $ssml="<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='$language'><prosody pitch='$pitch' rate='$rate'>$words</prosody></speak>"
  $op=$s.SynthesizeSsmlToStreamAsync($ssml)
  $task=$method.MakeGenericMethod([Windows.Media.SpeechSynthesis.SpeechSynthesisStream,Windows.Media.SpeechSynthesis,ContentType=WindowsRuntime]).Invoke($null,@($op))
  $stream=[System.IO.WindowsRuntimeStreamExtensions]::AsStreamForRead($task.Result)
  $wav=[IO.File]::Create((Join-Path $pwd "test-results/$name.wav"))
  $stream.CopyTo($wav)
  $wav.Dispose()
  $stream.Dispose()
  $s.Dispose()
}
Export-SpeechLine 'question' Heera "Daadu? <break time='420ms'/> Your recorder's still on." '+8%' '-6%'
Export-SpeechLine 'reflection' Heera "Chotu? <break time='260ms'/> Is that <emphasis>me</emphasis> on the other side?" '+12%' '+1%'
Export-SpeechLine 'resolve' Heera "Six scrolls, six places. Hold on Daadu, I'm coming!" '+5%' '+24%'
Export-SpeechLine 'mynah' Mark "Finally! He said you'd come. I said you'd be late!" '+25%' '+14%'
Export-SpeechLine 'couriers' Susan "Legend tells of six travellers who carried the scrolls out of Nalanda by firelight." '-4%' '+1%'
Export-SpeechLine 'promise' David "Hide them, <break time='220ms'/> where only the worthy can follow." '-13%' '-9%'

