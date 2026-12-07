const style = document.createElement('style');
style.textContent = `
	*{box-sizing:border-box} body{margin:0;font:15px system-ui,sans-serif;color:#20243a;background:#f3f5fa}
	.messenger{height:100vh;max-width:1100px;margin:auto;background:#fff;display:grid;grid-template-columns:280px 1fr;box-shadow:0 10px 40px #18204412}
	aside{padding:24px 14px;background:#fafaff;border-right:1px solid #eceef5}.brand{margin:0 8px 26px;font-size:21px}.brand span{color:#6558df}
	.label{margin:0 8px 10px;color:#9298aa;font-size:11px;font-weight:700;letter-spacing:.1em;text-transform:uppercase}
	.contact{width:100%;display:flex;align-items:center;gap:11px;padding:11px 9px;border:0;border-radius:11px;background:transparent;text-align:left;cursor:pointer;color:inherit}.contact:hover,.contact.selected{background:#eeedff}
	.avatar{width:40px;height:40px;flex:none;display:grid;place-items:center;border-radius:50%;background:#e2dfff;color:#5145c5;font-weight:700}
	.name{display:block;font-weight:650}.preview{display:block;max-width:175px;overflow:hidden;color:#858b9a;font-size:12px;text-overflow:ellipsis;white-space:nowrap}
	main{min-width:0;display:flex;flex-direction:column}.header{display:flex;align-items:center;gap:12px;padding:16px 22px;border-bottom:1px solid #eceef5}.header h2{margin:0;font-size:16px}.presence{color:#83899a;font-size:12px}
	.messages{flex:1;overflow:auto;display:flex;flex-direction:column;gap:12px;padding:24px}.bubble{max-width:75%;padding:10px 14px;border-radius:16px;background:#f0f1f6;overflow-wrap:anywhere}.bubble.mine{align-self:flex-end;background:#6558df;color:white;border-bottom-right-radius:5px}.bubble:not(.mine){border-bottom-left-radius:5px}
	form{display:flex;gap:10px;padding:15px 20px;border-top:1px solid #eceef5}input{flex:1;min-width:0;padding:12px 14px;border:1px solid #e0e3ec;border-radius:12px;font:inherit;outline:none}input:focus{border-color:#8075e9}form button{padding:0 20px;border:0;border-radius:11px;background:#6558df;color:white;font:inherit;font-weight:650;cursor:pointer}form button:hover{background:#5145c5}
	@media(max-width:600px){.messenger{grid-template-columns:70px 1fr}aside{padding:16px 6px}.brand{font-size:0;text-align:center}.brand span{font-size:19px}.label,.contact-copy{display:none}.contact{justify-content:center;padding:9px 0}.header{padding:13px}.messages{padding:16px 12px}form{padding:12px}form button{padding:0 14px}}
`;
document.head.append(style);
document.title = 'JustAnMessenger';

const conversations = [
	{ name: 'Alex Morgan', initials: 'AM', messages: [{ text: 'Hey! Welcome to JustAnMessenger 👋', mine: false }, { text: 'Your chats live right here.', mine: false }] },
	{ name: 'Sam Rivera', initials: 'SR', messages: [{ text: 'Are we still on for coffee?', mine: false }] },
	{ name: 'Jamie Chen', initials: 'JC', messages: [{ text: 'Sent you the photos!', mine: false }] }
];
let active = 0;

document.body.innerHTML = `
	<div class="messenger">
		<aside><h1 class="brand">JustAn<span>Messenger</span></h1><p class="label">Messages</p><nav id="contacts" aria-label="Conversations"></nav></aside>
		<main><header class="header" id="header"></header><section class="messages" id="messages" aria-live="polite" aria-label="Messages"></section>
			<form id="send-form"><input id="message-input" autocomplete="off" placeholder="Write a message…" aria-label="Write a message"><button>Send</button></form>
		</main>
	</div>`;

const contacts = document.querySelector('#contacts');
const messages = document.querySelector('#messages');
function safe(text) {
	return text.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}
function render() {
	contacts.innerHTML = conversations.map((chat, i) => `
		<button class="contact ${i === active ? 'selected' : ''}" data-index="${i}" aria-current="${i === active}">
			<span class="avatar">${chat.initials}</span><span class="contact-copy"><span class="name">${chat.name}</span><span class="preview">${safe(chat.messages.at(-1)?.text || 'No messages yet')}</span></span>
		</button>`).join('');
	const chat = conversations[active];
	document.querySelector('#header').innerHTML = `<span class="avatar">${chat.initials}</span><div><h2>${chat.name}</h2><span class="presence">Conversation</span></div>`;
	messages.innerHTML = chat.messages.map(message => `<div class="bubble ${message.mine ? 'mine' : ''}">${safe(message.text)}</div>`).join('');
	messages.scrollTop = messages.scrollHeight;
}
contacts.addEventListener('click', event => {
	const button = event.target.closest('[data-index]');
	if (button) { active = Number(button.dataset.index); render(); }
});
document.querySelector('#send-form').addEventListener('submit', event => {
	event.preventDefault();
	const input = document.querySelector('#message-input');
	const text = input.value.trim();
	if (!text) return;
	conversations[active].messages.push({ text, mine: true });
	input.value = '';
	render();
	input.focus();
});
render();
