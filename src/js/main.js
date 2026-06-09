const footerYear = document.querySelector('.footer__year')
const hamburger = document.querySelector('.hamburger')
const hamburgerInner = document.querySelector('.hamburger-inner')
const allSections = document.querySelectorAll('section')
const whiteSection = document.querySelectorAll('.white-section')
const navMobile = document.querySelector('.nav__mobile')
const mobileNavItems = document.querySelectorAll('.nav__mobile .nav-item')
const body = document.querySelector('body')
const nameInput = document.querySelector('#name')
const emailInput = document.querySelector('#email')
const contentInput = document.querySelector('#content')
const sendBtn = document.querySelector('.contact__form-btn')
const succesInfo = document.querySelector('.succes-info')

const navItems = document.querySelectorAll('.nav-item')
const sections = document.querySelectorAll('section[id]')
const nav = document.querySelector('.nav__desktop, .nav__mobile')

const handleCurrentYear = () => {
	const year = new Date().getFullYear()
	footerYear.innerText = year
}

const handleNav = () => {
	hamburger.classList.toggle('is-active')
	navMobile.classList.toggle('nav__mobile--active')
	if (hamburger.classList.contains('is-active')) {
		body.style.overflow = 'hidden'
	} else {
		body.style.overflow = 'scroll'
	}
}

const closeMobileNav = () => {
	navMobile.classList.remove('nav__mobile--active')
	hamburger.classList.remove('is-active')
	body.style.overflow = 'scroll'
}

const showError = input => {
	const box = input.closest('.contact__form-box')
	if (!box) return

	const error = box.querySelector('.error-input')
	if (!error) return

	error.style.opacity = '1'
}

const checkMail = email => {
	const re =
		/^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\\.,;:\s@\"]+\.)+[^<>()[\]\\.,;:\s@\"]{2,})$/i

	if (email.value === '') {
		showError(emailInput)
		return
	}

	if (re.test(emailInput.value)) {
		clearError(emailInput)
	} else {
		showError(emailInput)
	}
}
const clearError = input => {
	const box = input.closest('.contact__form-box')
	if (!box) return

	const error = box.querySelector('.error-input')
	if (!error) return

	error.style.opacity = '0'
}

const checkForm = input => {
	input.forEach(el => {
		if (el.value === '') {
			showError(el)
		} else {
			clearError(el)
		}
	})
}

const checkSuccess = () => {
	const allBoxes = document.querySelectorAll('.contact__form-box')

	let hasError = false

	allBoxes.forEach(box => {
		const error = box.querySelector('.error-input')
		if (!error) return

		if (error.style.opacity === '1') {
			hasError = true
		}
	})

	if (!hasError) {
		succesInfo.style.opacity = '1'
	} else {
		succesInfo.style.opacity = '0'
	}
}

const initContactForm = () => {
	if (!sendBtn) return

	sendBtn.addEventListener('click', e => {
		e.preventDefault()
		checkForm([nameInput, contentInput])
		checkMail(emailInput)
		checkSuccess()
	})
}

const handleObserver = () => {
	const currentSection = window.scrollY
	const header = document.querySelector('.header')

	if (header && currentSection < header.offsetHeight - 30) {
		hamburgerInner.classList.remove('hamburger-dark-inner')
		return
	}

	allSections.forEach(section => {
		if (section.classList.contains('white-section') && section.offsetTop - 30 <= currentSection) {
			hamburgerInner.classList.add('hamburger-dark-inner')
		} else if (!section.classList.contains('white-section') && section.offsetTop - 30 <= currentSection) {
			hamburgerInner.classList.remove('hamburger-dark-inner')
		}
	})
}

let lastActiveId = null

const removeActive = () => {
	navItems.forEach(item => item.classList.remove('nav-item--active'))
}

const setActive = selector => {
	removeActive()
	const el = document.querySelector(selector)
	if (el) el.classList.add('nav-item--active')
}

const homeSelector = '.nav-item[href*="index.html"]'

const getNavBottom = () => {
	return nav ? nav.getBoundingClientRect().bottom : 0
}

const getActiveSection = () => {
	const navLine = getNavBottom()

	let activeSection = null

	sections.forEach(section => {
		const rect = section.getBoundingClientRect()

		if (rect.top <= navLine && rect.bottom >= navLine) {
			activeSection = section
		}
	})

	return activeSection
}

const handleScrollSpy = () => {
	const scrollTop = window.scrollY
	const path = window.location.pathname

	const isHomePage = path.includes('index.html') || path === '/' || path.endsWith('/')

	if (scrollTop < 80) {
		lastActiveId = 'home'
		setActive(homeSelector)
		return
	}

	const activeSection = getActiveSection()

	if (activeSection) {
		lastActiveId = activeSection.id
		setActive(`.nav-item[href*="${activeSection.id}"]`)
		return
	}

	if (lastActiveId) {
		setActive(lastActiveId === 'home' ? homeSelector : `.nav-item[href*="${lastActiveId}"]`)
	}
}

const setActiveByPage = () => {
	const path = window.location.pathname

	if (path.includes('offert.html')) {
		setActive('.nav-item[href*="offert"]')
		return
	}

	if (path.includes('contact.html')) {
		setActive('.nav-item[href*="contact"]')
		return
	}

	setActive('.nav-item[href*="index.html"]')
}

const path = window.location.pathname
const isHomePage = path.includes('index.html') || path === '/' || path.endsWith('/')

if (isHomePage) {
	window.addEventListener('scroll', handleScrollSpy)
	window.addEventListener('resize', handleScrollSpy)
}

//-------------------------------------------//
hamburger.addEventListener('click', handleNav)
mobileNavItems.forEach(item => {
	item.addEventListener('click', closeMobileNav)
})
navMobile.addEventListener('click', e => {
	if (!e.target.closest('.nav-item')) {
		closeMobileNav()
	}
})
window.addEventListener('scroll', handleObserver)
document.addEventListener('DOMContentLoaded', () => {
	if (isHomePage) {
		handleScrollSpy()
	}
	handleObserver()
	setActiveByPage()
	handleCurrentYear()
	initContactForm()
})
