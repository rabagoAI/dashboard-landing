<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
    <!-- Navigation -->
    <nav class="bg-white shadow-sm">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center py-4">
          <div class="flex items-center">
            <div class="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span class="text-white font-bold text-sm">AD</span>
            </div>
            <span class="ml-2 text-xl font-bold text-gray-900">AnalyticsDash</span>
          </div>
          <div class="flex items-center space-x-4">
            <a href="#features" class="text-gray-600 hover:text-blue-600">Características</a>
            <a href="#pricing" class="text-gray-600 hover:text-blue-600">Precios</a>
            <router-link to="/login" class="text-gray-600 hover:text-blue-600">Iniciar Sesión</router-link>
            <router-link to="/signup"
              class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
              Comenzar Gratis
            </router-link>
          </div>
        </div>
      </div>
    </nav>

    <!-- Hero Section -->
    <section class="py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 class="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
          Tu Negocio,
          <span class="text-blue-600">Datos Claros</span>
        </h1>
        <p class="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          Dashboard inteligente que transforma tus datos en decisiones.
          Visualiza métricas clave, identifica tendencias y haz crecer tu negocio.
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <router-link to="/signup"
            class="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors">
            Comenzar Gratis 14 Días
          </router-link>
          <a href="#demo"
            class="border border-gray-300 text-gray-700 px-8 py-4 rounded-lg text-lg font-semibold hover:border-blue-600 transition-colors">
            Ver Demo
          </a>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section id="features" class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-3xl font-bold text-gray-900 mb-4">
            Todo lo que necesitas en un solo lugar
          </h2>
        </div>

        <div class="grid md:grid-cols-3 gap-8">
          <div class="bg-gray-50 p-6 rounded-xl">
            <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <span class="text-2xl">📊</span>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3">Gráficos en Tiempo Real</h3>
            <p class="text-gray-600">
              Visualiza tus datos con gráficos interactivos.
            </p>
          </div>

          <div class="bg-gray-50 p-6 rounded-xl">
            <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <span class="text-2xl">🔗</span>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3">Múltiples Fuentes</h3>
            <p class="text-gray-600">
              Conecta Shopify, Google Analytics y más.
            </p>
          </div>

          <div class="bg-gray-50 p-6 rounded-xl">
            <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <span class="text-2xl">📱</span>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3">Totalmente Responsive</h3>
            <p class="text-gray-600">
              Accede desde cualquier dispositivo.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Pricing Section -->
    <section id="pricing" class="py-20 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-4xl font-bold text-gray-900 mb-4">
            Precios Simples y Transparentes
          </h2>
          <p class="text-xl text-gray-600 max-w-2xl mx-auto">
            Elige el plan perfecto para tu negocio. Todos incluyen prueba gratuita de 14 días.
          </p>

          <!-- Toggle Mensual/Anual -->
          <div class="flex justify-center items-center space-x-4 mt-8">
            <span class="text-gray-900 font-medium">Facturación mensual</span>
            <button class="relative rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500">
              <div class="w-14 h-8 bg-blue-600 rounded-full"></div>
              <div
                class="absolute top-1 left-1 bg-white w-6 h-6 rounded-full transition-transform duration-300 transform translate-x-8">
              </div>
            </button>
            <div class="flex items-center">
              <span class="text-gray-900 font-medium">Facturación anual</span>
              <span class="ml-2 bg-green-100 text-green-800 text-sm px-2 py-1 rounded-full">-20%</span>
            </div>
          </div>
        </div>

        <div class="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <!-- Plan Básico -->
          <div class="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 flex flex-col">
            <div class="flex-1">
              <h3 class="text-2xl font-bold text-gray-900 mb-2">Básico</h3>
              <p class="text-gray-600 mb-6">Perfecto para emprendedores y pequeños negocios</p>

              <div class="mb-6">
                <span class="text-4xl font-bold text-gray-900">$29</span>
                <span class="text-gray-600">/mes</span>
              </div>

              <ul class="space-y-4 mb-8">
                <li class="flex items-center">
                  <svg class="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clip-rule="evenodd"></path>
                  </svg>
                  <span>1 Dashboard personalizado</span>
                </li>
                <li class="flex items-center">
                  <svg class="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clip-rule="evenodd"></path>
                  </svg>
                  <span>Hasta 10,000 registros/mes</span>
                </li>
                <li class="flex items-center">
                  <svg class="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clip-rule="evenodd"></path>
                  </svg>
                  <span>Gráficos básicos y KPIs</span>
                </li>
                <li class="flex items-center">
                  <svg class="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clip-rule="evenodd"></path>
                  </svg>
                  <span>Soporte por email</span>
                </li>
                <li class="flex items-center">
                  <svg class="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clip-rule="evenodd"></path>
                  </svg>
                  <span>Actualizaciones mensuales</span>
                </li>
              </ul>
            </div>

            <router-link to="/signup"
              class="block w-full bg-gray-900 text-white text-center py-4 rounded-lg font-semibold hover:bg-gray-800 transition-colors">
              Comenzar Prueba Gratis
            </router-link>
            <p class="text-center text-gray-500 text-sm mt-2">Sin tarjeta de crédito requerida</p>
          </div>

          <!-- Plan Profesional - Destacado -->
          <div
            class="bg-white rounded-2xl shadow-xl border-2 border-blue-600 p-8 flex flex-col relative transform scale-105">
            <div class="absolute -top-4 left-1/2 transform -translate-x-1/2">
              <span class="bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                Más Popular
              </span>
            </div>

            <div class="flex-1">
              <h3 class="text-2xl font-bold text-gray-900 mb-2">Profesional</h3>
              <p class="text-gray-600 mb-6">Ideal para negocios en crecimiento y equipos</p>

              <div class="mb-6">
                <span class="text-4xl font-bold text-gray-900">$79</span>
                <span class="text-gray-600">/mes</span>
              </div>

              <ul class="space-y-4 mb-8">
                <li class="flex items-center">
                  <svg class="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clip-rule="evenodd"></path>
                  </svg>
                  <span>3 Dashboards personalizados</span>
                </li>
                <li class="flex items-center">
                  <svg class="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clip-rule="evenodd"></path>
                  </svg>
                  <span>Datos y registros ilimitados</span>
                </li>
                <li class="flex items-center">
                  <svg class="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clip-rule="evenodd"></path>
                  </svg>
                  <span>Gráficos avanzados y predicciones</span>
                </li>
                <li class="flex items-center">
                  <svg class="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clip-rule="evenodd"></path>
                  </svg>
                  <span>Soporte prioritario 24/5</span>
                </li>
                <li class="flex items-center">
                  <svg class="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clip-rule="evenodd"></path>
                  </svg>
                  <span>Integraciones personalizadas</span>
                </li>
                <li class="flex items-center">
                  <svg class="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clip-rule="evenodd"></path>
                  </svg>
                  <span>Exportación de reportes</span>
                </li>
              </ul>
            </div>

            <router-link to="/signup"
              class="block w-full bg-blue-600 text-white text-center py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
              Comenzar Prueba Gratis
            </router-link>
            <p class="text-center text-gray-500 text-sm mt-2">14 días gratis, luego $79/mes</p>
          </div>

          <!-- Plan Enterprise -->
          <div class="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 flex flex-col">
            <div class="flex-1">
              <h3 class="text-2xl font-bold text-gray-900 mb-2">Enterprise</h3>
              <p class="text-gray-600 mb-6">Para grandes empresas y necesidades específicas</p>

              <div class="mb-6">
                <span class="text-4xl font-bold text-gray-900">$199</span>
                <span class="text-gray-600">/mes</span>
              </div>

              <ul class="space-y-4 mb-8">
                <li class="flex items-center">
                  <svg class="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clip-rule="evenodd"></path>
                  </svg>
                  <span>Dashboards ilimitados</span>
                </li>
                <li class="flex items-center">
                  <svg class="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clip-rule="evenodd"></path>
                  </svg>
                  <span>API personalizada y webhooks</span>
                </li>
                <li class="flex items-center">
                  <svg class="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clip-rule="evenodd"></path>
                  </svg>
                  <span>Soporte 24/7 dedicado</span>
                </li>
                <li class="flex items-center">
                  <svg class="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clip-rule="evenodd"></path>
                  </svg>
                  <span>White-label y marca personalizada</span>
                </li>
                <li class="flex items-center">
                  <svg class="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clip-rule="evenodd"></path>
                  </svg>
                  <span>Integraciones empresariales</span>
                </li>
                <li class="flex items-center">
                  <svg class="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clip-rule="evenodd"></path>
                  </svg>
                  <span>Entrenamiento y onboarding</span>
                </li>
              </ul>
            </div>

            <router-link to="/signup"
              class="block w-full bg-gray-900 text-white text-center py-4 rounded-lg font-semibold hover:bg-gray-800 transition-colors">
              Contactar Ventas
            </router-link>
            <p class="text-center text-gray-500 text-sm mt-2">Plan personalizado para tu empresa</p>
          </div>
        </div>

        <!-- Garantía -->
        <div class="text-center mt-12">
          <div class="inline-flex items-center bg-green-50 text-green-800 px-6 py-3 rounded-lg">
            <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clip-rule="evenodd"></path>
            </svg>
            <span class="font-semibold">Garantía de 30 días - Si no te gusta, te devolvemos tu dinero</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials Section -->
    <section id="testimonials" class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-4xl font-bold text-gray-900 mb-4">
            Lo que dicen nuestros clientes
          </h2>
          <p class="text-xl text-gray-600 max-w-2xl mx-auto">
            Más de 500 empresas confían en AnalyticsDash para tomar decisiones basadas en datos
          </p>
        </div>

        <div class="grid md:grid-cols-3 gap-8">
          <!-- Testimonio 1 -->
          <div class="bg-gray-50 rounded-2xl p-8">
            <div class="flex items-center mb-6">
              <div class="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <span class="text-blue-600 font-bold">MR</span>
              </div>
              <div class="ml-4">
                <h4 class="font-semibold text-gray-900">María Rodríguez</h4>
                <p class="text-gray-600 text-sm">CEO, TiendaOnline</p>
              </div>
            </div>
            <div class="flex text-yellow-400 mb-4">
              ⭐⭐⭐⭐⭐
            </div>
            <p class="text-gray-700 italic">
              "AnalyticsDash revolucionó cómo tomamos decisiones. En 3 meses aumentamos nuestras ventas un 40% gracias a
              los insights que obtuvimos."
            </p>
          </div>

          <!-- Testimonio 2 -->
          <div class="bg-gray-50 rounded-2xl p-8">
            <div class="flex items-center mb-6">
              <div class="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <span class="text-green-600 font-bold">CP</span>
              </div>
              <div class="ml-4">
                <h4 class="font-semibold text-gray-900">Carlos Pérez</h4>
                <p class="text-gray-600 text-sm">Director Marketing, TechStart</p>
              </div>
            </div>
            <div class="flex text-yellow-400 mb-4">
              ⭐⭐⭐⭐⭐
            </div>
            <p class="text-gray-700 italic">
              "La integración con Google Analytics y Shopify fue impecable. Ahora todo mi equipo tiene acceso a datos en
              tiempo real."
            </p>
          </div>

          <!-- Testimonio 3 -->
          <div class="bg-gray-50 rounded-2xl p-8">
            <div class="flex items-center mb-6">
              <div class="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                <span class="text-purple-600 font-bold">AG</span>
              </div>
              <div class="ml-4">
                <h4 class="font-semibold text-gray-900">Ana García</h4>
                <p class="text-gray-600 text-sm">Emprendedora, EcoStore</p>
              </div>
            </div>
            <div class="flex text-yellow-400 mb-4">
              ⭐⭐⭐⭐⭐
            </div>
            <p class="text-gray-700 italic">
              "Como pequeña empresaria, no podía pagar un equipo de análisis. AnalyticsDash me dio ese poder por una
              fracción del costo."
            </p>
          </div>
        </div>

        <!-- Stats -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 text-center">
          <div>
            <div class="text-3xl font-bold text-blue-600">500+</div>
            <div class="text-gray-600">Empresas</div>
          </div>
          <div>
            <div class="text-3xl font-bold text-green-600">98%</div>
            <div class="text-gray-600">Satisfacción</div>
          </div>
          <div>
            <div class="text-3xl font-bold text-purple-600">24/7</div>
            <div class="text-gray-600">Soporte</div>
          </div>
          <div>
            <div class="text-3xl font-bold text-orange-600">15min</div>
            <div class="text-gray-600">Configuración</div>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ Section -->
    <section id="faq" class="py-20 bg-gray-50">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-4xl font-bold text-gray-900 mb-4">
            Preguntas Frecuentes
          </h2>
          <p class="text-xl text-gray-600">
            Respuestas a las dudas más comunes sobre AnalyticsDash
          </p>
        </div>

        <div class="space-y-6">
          <!-- Pregunta 1 -->
          <div class="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <button class="flex justify-between items-center w-full text-left" @click="toggleFAQ(1)">
              <h3 class="text-lg font-semibold text-gray-900">
                ¿Cómo funciona la prueba gratuita?
              </h3>
              <svg class="w-5 h-5 text-gray-500 transition-transform duration-300"
                :class="{ 'rotate-180': openFAQ === 1 }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
              </svg>
            </button>
            <div v-show="openFAQ === 1" class="mt-4 text-gray-600">
              <p>Ofrecemos 14 días completamente gratis sin requerir tarjeta de crédito. Tienes acceso a todas las
                features del plan que elijas. Si decides continuar después del periodo de prueba, simplemente eliges tu
                plan de pago.</p>
            </div>
          </div>

          <!-- Pregunta 2 -->
          <div class="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <button class="flex justify-between items-center w-full text-left" @click="toggleFAQ(2)">
              <h3 class="text-lg font-semibold text-gray-900">
                ¿Qué fuentes de datos puedo conectar?
              </h3>
              <svg class="w-5 h-5 text-gray-500 transition-transform duration-300"
                :class="{ 'rotate-180': openFAQ === 2 }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
              </svg>
            </button>
            <div v-show="openFAQ === 2" class="mt-4 text-gray-600">
              <p>Puedes conectar múltiples fuentes: Shopify, WooCommerce, Google Analytics, Google Sheets, Excel/CSV,
                MySQL, PostgreSQL, y APIs personalizadas. También ofrecemos integraciones específicas para necesidades
                empresariales.</p>
            </div>
          </div>

          <!-- Pregunta 3 -->
          <div class="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <button class="flex justify-between items-center w-full text-left" @click="toggleFAQ(3)">
              <h3 class="text-lg font-semibold text-gray-900">
                ¿Es necesario tener conocimientos técnicos?
              </h3>
              <svg class="w-5 h-5 text-gray-500 transition-transform duration-300"
                :class="{ 'rotate-180': openFAQ === 3 }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
              </svg>
            </button>
            <div v-show="openFAQ === 3" class="mt-4 text-gray-600">
              <p>No, nuestro dashboard está diseñado para ser intuitivo. La configuración inicial toma menos de 15
                minutos con nuestras guías paso a paso. Para integraciones complejas, nuestro equipo de soporte te ayuda
                sin costo adicional.</p>
            </div>
          </div>

          <!-- Pregunta 4 -->
          <div class="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <button class="flex justify-between items-center w-full text-left" @click="toggleFAQ(4)">
              <h3 class="text-lg font-semibold text-gray-900">
                ¿Puedo cambiar de plan después?
              </h3>
              <svg class="w-5 h-5 text-gray-500 transition-transform duration-300"
                :class="{ 'rotate-180': openFAQ === 4 }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
              </svg>
            </button>
            <div v-show="openFAQ === 4" class="mt-4 text-gray-600">
              <p>Sí, puedes cambiar entre planes en cualquier momento. Si subes de plan, el cambio es inmediato. Si
                bajas de plan, el cambio se aplica en tu próximo ciclo de facturación. No hay cargos por cambios.</p>
            </div>
          </div>

          <!-- Pregunta 5 -->
          <div class="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <button class="flex justify-between items-center w-full text-left" @click="toggleFAQ(5)">
              <h3 class="text-lg font-semibold text-gray-900">
                ¿Qué tipo de soporte ofrecen?
              </h3>
              <svg class="w-5 h-5 text-gray-500 transition-transform duration-300"
                :class="{ 'rotate-180': openFAQ === 5 }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
              </svg>
            </button>
            <div v-show="openFAQ === 5" class="mt-4 text-gray-600">
              <p>Ofrecemos soporte por email para todos los planes. Los planes Profesional y Enterprise incluyen soporte
                prioritario y chat en vivo. También tenemos documentación extensa, tutoriales en video y webinars
                semanales.</p>
            </div>
          </div>

          <!-- Pregunta 6 -->
          <div class="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <button class="flex justify-between items-center w-full text-left" @click="toggleFAQ(6)">
              <h3 class="text-lg font-semibold text-gray-900">
                ¿Mis datos están seguros?
              </h3>
              <svg class="w-5 h-5 text-gray-500 transition-transform duration-300"
                :class="{ 'rotate-180': openFAQ === 6 }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
              </svg>
            </button>
            <div v-show="openFAQ === 6" class="mt-4 text-gray-600">
              <p>Absolutamente. Usamos encriptación end-to-end, servidores seguros en la UE, y cumplimos con GDPR. Tus
                datos son 100% tuyos y puedes exportarlos o eliminarlos en cualquier momento. Realizamos backups
                diarios.</p>
            </div>
          </div>
        </div>

        <!-- CTA FAQ -->
        <div class="text-center mt-12">
          <p class="text-gray-600 mb-6">¿Tienes otra pregunta?</p>
          <a href="mailto:soporte@analyticsdash.com"
            class="inline-flex items-center text-blue-600 font-semibold hover:text-blue-700">
            <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"></path>
              <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"></path>
            </svg>
            Contáctanos: soporte@analyticsdash.com
          </a>
        </div>
      </div>
    </section>
    <!-- Final CTA Section -->
    <section class="py-20 bg-gradient-to-r from-blue-600 to-purple-700">
      <div class="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
        <h2 class="text-4xl md:text-5xl font-bold text-white mb-6">
          Comienza tu viaje de datos hoy mismo
        </h2>
        <p class="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
          Únete a más de 500 empresas que ya toman decisiones inteligentes con AnalyticsDash.
          Sin riesgos, sin compromisos a largo plazo.
        </p>

        <div class="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
          <router-link to="/signup"
            class="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg">
            Comenzar Prueba Gratis 14 Días
          </router-link>
          <a href="#demo"
            class="border border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
            Solicitar Demo Personalizado
          </a>
        </div>

        <!-- Beneficios rápidos -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 text-white">
          <div class="flex items-center justify-center">
            <svg class="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z">
              </path>
            </svg>
            <span class="font-semibold">Sin tarjeta de crédito</span>
          </div>
          <div class="flex items-center justify-center">
            <svg class="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z">
              </path>
            </svg>
            <span class="font-semibold">Garantía de 30 días</span>
          </div>
          <div class="flex items-center justify-center">
            <svg class="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z">
              </path>
            </svg>
            <span class="font-semibold">Configuración en 15min</span>
          </div>
        </div>

        <!-- Testimonio final -->
        <div class="mt-12 bg-white bg-opacity-10 rounded-2xl p-6 max-w-2xl mx-auto">
          <div class="flex items-center justify-center mb-4">
            <div class="flex text-yellow-400">
              ⭐⭐⭐⭐⭐
            </div>
          </div>
          <p class="text-white italic text-lg mb-4">
            "En solo 2 semanas con AnalyticsDash identificamos oportunidades que aumentaron nuestro ROI en un 65%. La
            mejor inversión del año."
          </p>
          <div class="text-blue-100 font-semibold">
            — Javier Martínez, Director de Growth
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
<footer class="bg-gray-900 text-white">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      <!-- Logo y Descripción -->
      <div class="lg:col-span-1">
        <div class="flex items-center mb-4">
          <div class="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <span class="text-white font-bold text-sm">AD</span>
          </div>
          <span class="ml-2 text-xl font-bold">AnalyticsDash</span>
        </div>
        <p class="text-gray-400 mb-4">
          Transformamos tus datos en decisiones inteligentes. Dashboard potente para empresas de todos los tamaños.
        </p>
        <div class="flex space-x-4">
          <a href="#" class="text-gray-400 hover:text-white transition-colors">
            <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
            </svg>
          </a>
          <a href="#" class="text-gray-400 hover:text-white transition-colors">
            <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/>
            </svg>
          </a>
          <a href="#" class="text-gray-400 hover:text-white transition-colors">
            <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
          </a>
        </div>
      </div>

      <!-- Producto -->
      <div>
        <h3 class="text-lg font-semibold mb-4">Producto</h3>
        <ul class="space-y-2">
          <li><a href="#features" class="text-gray-400 hover:text-white transition-colors">Características</a></li>
          <li><a href="#pricing" class="text-gray-400 hover:text-white transition-colors">Precios</a></li>
          <li><a href="#testimonials" class="text-gray-400 hover:text-white transition-colors">Casos de Éxito</a></li>
          <li><a href="#faq" class="text-gray-400 hover:text-white transition-colors">FAQ</a></li>
          <li><router-link to="/login" class="text-gray-400 hover:text-white transition-colors">Iniciar Sesión</router-link></li>
        </ul>
      </div>

      <!-- Soporte -->
      <div>
        <h3 class="text-lg font-semibold mb-4">Soporte</h3>
        <ul class="space-y-2">
          <li><a href="mailto:soporte@analyticsdash.com" class="text-gray-400 hover:text-white transition-colors">Centro de Ayuda</a></li>
          <li><a href="mailto:soporte@analyticsdash.com" class="text-gray-400 hover:text-white transition-colors">Contactar Soporte</a></li>
          <li><a href="#" class="text-gray-400 hover:text-white transition-colors">Documentación</a></li>
          <li><a href="#" class="text-gray-400 hover:text-white transition-colors">Tutoriales</a></li>
          <li><a href="#" class="text-gray-400 hover:text-white transition-colors">Estado del Sistema</a></li>
        </ul>
      </div>

      <!-- Legal -->
      <div>
        <h3 class="text-lg font-semibold mb-4">Legal</h3>
        <ul class="space-y-2">
          <li><a href="#" class="text-gray-400 hover:text-white transition-colors">Términos de Servicio</a></li>
          <li><a href="#" class="text-gray-400 hover:text-white transition-colors">Política de Privacidad</a></li>
          <li><a href="#" class="text-gray-400 hover:text-white transition-colors">Cookies</a></li>
          <li><a href="#" class="text-gray-400 hover:text-white transition-colors">GDPR</a></li>
        </ul>
      </div>
    </div>

    <!-- Contact Info -->
    <div class="border-t border-gray-800 mt-8 pt-8">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
        <div class="flex items-center justify-center md:justify-start">
          <svg class="w-5 h-5 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
          </svg>
          <a href="mailto:hola@analyticsdash.com" class="text-gray-400 hover:text-white transition-colors">
            hola@analyticsdash.com
          </a>
        </div>
        <div class="flex items-center justify-center md:justify-start">
          <svg class="w-5 h-5 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
          </svg>
          <span class="text-gray-400">Madrid, España</span>
        </div>
        <div class="flex items-center justify-center md:justify-start">
          <svg class="w-5 h-5 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
          <span class="text-gray-400">Soporte 24/5</span>
        </div>
      </div>
    </div>

    <!-- Copyright -->
    <div class="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
      <p class="text-gray-400 text-sm">
        © 2024 AnalyticsDash. Todos los derechos reservados.
      </p>
      <div class="flex space-x-6 mt-4 md:mt-0">
        <span class="text-gray-400 text-sm">Hecho con ❤️ en España</span>
      </div>
    </div>
  </div>
</footer>
  </div>
</template>

<script setup>
// Lógica simple para la landing page
</script>