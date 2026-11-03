const { spawn } = require('child_process');

async function main() {
  const proc = spawn('npx.cmd', ['-y', '@hostinger/mcp@latest'], {
    stdio: ['pipe', 'pipe', 'inherit'],
    shell: true
  });

  let buffer = '';
  const pending = new Map();

  proc.stdout.on('data', (d) => {
    buffer += d.toString();
    const lines = buffer.split('\n');
    buffer = lines.pop();
    for (const line of lines) {
      if (!line.trim()) continue;
      try {
        const parsed = JSON.parse(line);
        if (parsed.id && pending.has(parsed.id)) {
          pending.get(parsed.id)(parsed);
          pending.delete(parsed.id);
        }
      } catch (e) {}
    }
  });

  let msgId = 1;
  function call(method, params) {
    return new Promise((resolve) => {
      const id = msgId++;
      pending.set(id, resolve);
      proc.stdin.write(JSON.stringify({ jsonrpc: '2.0', id, method, params }) + '\n');
    });
  }

  await call('initialize', {
    protocolVersion: '2024-11-05',
    capabilities: {},
    clientInfo: { name: 'deploy-agent', version: '1.0' }
  });

  const domain = 'spectrumplumbingirvine.com';
  const buildUuid = '01a1a161-9813-71c2-b635-a5dfc0b001ae';

  for (let i = 0; i < 20; i++) {
    const res = await call('tools/call', {
      name: 'execute',
      arguments: {
        operation: 'hosting_get-deployment',
        params: { domain, buildUuid }
      }
    });

    const parsed = JSON.parse(res.result?.content?.[0]?.text || '{}');
    const state = parsed.build?.state || parsed.state;
    console.log('Poll ' + (i + 1) + ': State = ' + state);

    if (state === 'completed') {
      console.log('Build completed successfully on Hostinger!');
      break;
    }
    if (state === 'failed') {
      console.error('Build failed:', JSON.stringify(parsed, null, 2));
      break;
    }
    await new Promise((r) => setTimeout(r, 8000));
  }

  proc.kill();
}

main().catch(console.error);

