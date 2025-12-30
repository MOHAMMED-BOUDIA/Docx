/* Global interactions: smooth scroll, mobile nav, CV download, form validation */
document.addEventListener('DOMContentLoaded', function(){
	console.log('Portfolio ready');

	// Mobile nav toggle
	var navToggle = document.getElementById('navToggle');
	var mainNav = document.getElementById('mainNav');
	if(navToggle && mainNav){
		navToggle.addEventListener('click', function(){
			mainNav.classList.toggle('open');
			navToggle.classList.toggle('open');
			if(mainNav.classList.contains('open')){
				mainNav.style.display = 'flex';
			} else {
				mainNav.style.display = '';
			}
		});
	}

	// Smooth scroll for in-page anchors with data-target
	document.querySelectorAll('a[data-target], a[href^="#"]').forEach(function(link){
		link.addEventListener('click', function(e){
			var href = link.getAttribute('href');
			if(href && href.startsWith('#')){
				var target = document.querySelector(href);
				if(target){
					e.preventDefault();
					target.scrollIntoView({behavior:'smooth',block:'start'});
					// close mobile nav
					if(mainNav && mainNav.classList.contains('open')){ mainNav.classList.remove('open'); mainNav.style.display=''; }
				}
			}
		});
	});

	// Download CV handler: attempts to download media/CV.pdf, otherwise generates a basic text CV
	var downloadBtn = document.getElementById('downloadCv');
	if(downloadBtn){
		downloadBtn.addEventListener('click', function(){
			var url = 'media/CV.pdf';
			fetch(url, {method:'HEAD'}).then(function(resp){
				if(resp.ok){ window.location = url; }
				else { generateFallbackCV(); }
			}).catch(function(){ generateFallbackCV(); });
		});
	}

	function generateFallbackCV(){
		var text = 'DOCX\nIT & Accounting Student\n\nContact: DOCX@gmail.com | 06 11 29 40 80\n\nSummary:\nMotivated student with experience in web development, automation and financial systems.';
		var blob = new Blob([text],{type:'text/plain'});
		var a = document.createElement('a');
		a.href = URL.createObjectURL(blob);
		a.download = 'DOCX_CV.txt';
		document.body.appendChild(a);
		a.click();
		a.remove();
		URL.revokeObjectURL(a.href);
	}

	// Contact form validation
	var form = document.getElementById('contactForm');
	if(form){
		var formMessage = document.getElementById('formMessage');
		form.addEventListener('submit', function(e){
			e.preventDefault();
			var name = form.name.value.trim();
			var email = form.email.value.trim();
			var message = form.message.value.trim();
			var emailRegex = /^\S+@\S+\.\S+$/;
			if(!name){ showMessage('Please enter your name.', true); return; }
			if(!email || !emailRegex.test(email)){ showMessage('Please enter a valid email.', true); return; }
			if(!message || message.length < 10){ showMessage('Please enter a longer message (10+ characters).', true); return; }

			// In a real app you'd POST to a backend. Here we simulate success.
			showMessage('Message sent — thank you!', false);
			form.reset();
		});
		function showMessage(text, isError){
			if(formMessage){ formMessage.textContent = text; formMessage.style.color = isError ? '#ff7b7b' : '' }
		}
	}
});
