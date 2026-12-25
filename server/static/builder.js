async function info(){
  const j = await (await fetch('/api/buildinfo')).json();
  document.getElementById('host').value = j.host;
  document.getElementById('port').value = j.port;
  document.getElementById('key').value = j.key;
}

async function start(){
  const host = document.getElementById('host').value.trim();
  const port = document.getElementById('port').value.trim();
  const key  = document.getElementById('key').value.trim();
  const name = document.getElementById('name').value.trim() || 'NexAgent';
  if(!host || !port || !key){ alert('Host, port ve key bos ola bilmez'); return; }

  document.getElementById('go').disabled = true;
  document.getElementById('dzone').innerHTML = '';
  document.getElementById('log').textContent = 'Basladi...';

  const fd = new FormData();
  fd.append('host', host);
  fd.append('port', port);
  fd.append('key', key);
  fd.append('name', name);

  const r = await fetch('/builder/start', {method:'POST', body:fd});
  const j = await r.json();
  if(j.error){ alert(j.error); document.getElementById('go').disabled = false; return; }
  poll(j.id);
}

async function poll(id){
  const j = await (await fetch('/builder/status/' + id)).json();
  const el = document.getElementById('log');
  el.textContent = j.log.join('\n');
  el.scrollTop = el.scrollHeight;

  if(j.state === 'done'){
    document.getElementById('go').disabled = false;
    document.getElementById('dzone').innerHTML =
      '<a class="dl" href="/builder/download/' + j.exe + '">YUKLE: ' + j.exe + '</a>';
    recent();
  } else if(j.state === 'error'){
    document.getElementById('go').disabled = false;
  } else {
    setTimeout(function(){ poll(id); }, 1000);
  }
}

async function recent(){
  const j = await (await fetch('/builder/recent')).json();
  document.getElementById('recent').innerHTML = j.length
    ? j.map(function(x){
        return '<tr><td>' + x.name + '</td><td>' + x.size + ' MB</td>' +
               '<td><a href="/builder/download/' + x.name + '">yukle</a></td></tr>';
      }).join('')
    : '<tr><td>hele yoxdur</td></tr>';
}

info();
recent();