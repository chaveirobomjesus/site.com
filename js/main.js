(function ($) {
    "use strict";

    // Spinner
    var spinner = function () {
        setTimeout(function () {
            if ($('#spinner').length > 0) {
                $('#spinner').removeClass('show');
            }
        }, 1);
    };
    spinner();
    
    
    // Initiate the wowjs
    new WOW().init();


    // Sticky Navbar
    $(window).scroll(function () {
        if ($(this).scrollTop() > 45) {
            $('.navbar').addClass('sticky-top shadow-sm');
        } else {
            $('.navbar').removeClass('sticky-top shadow-sm');
        }
    });
    
    
    // Dropdown on mouse hover
    const $dropdown = $(".dropdown");
    const $dropdownToggle = $(".dropdown-toggle");
    const $dropdownMenu = $(".dropdown-menu");
    const showClass = "show";
    
    $(window).on("load resize", function() {
        if (this.matchMedia("(min-width: 992px)").matches) {
            $dropdown.hover(
            function() {
                const $this = $(this);
                $this.addClass(showClass);
                $this.find($dropdownToggle).attr("aria-expanded", "true");
                $this.find($dropdownMenu).addClass(showClass);
            },
            function() {
                const $this = $(this);
                $this.removeClass(showClass);
                $this.find($dropdownToggle).attr("aria-expanded", "false");
                $this.find($dropdownMenu).removeClass(showClass);
            }
            );
        } else {
            $dropdown.off("mouseenter mouseleave");
        }
    });
    
    
    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });


    // Facts counter
    $('[data-toggle="counter-up"]').counterUp({
        delay: 10,
        time: 2000
    });


    // Modal Video
    $(document).ready(function () {
        var $videoSrc; 
    
        $('.btn-play').click(function () {
            $videoSrc = $(this).data("src");
        });
    
        $('#videoModal').on('shown.bs.modal', function (e) {
            $("#video").attr('src', $videoSrc + "?autoplay=1&modestbranding=1&rel=0");
        });
    
        $('#videoModal').on('hide.bs.modal', function (e) {
            $("#video").attr('src', "");
        });
    });
    
    
    


    // Testimonials carousel
    $(".testimonial-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        center: true,
        margin: 24,
        dots: true,
        loop: true,
        nav : false,
        responsive: {
            0:{
                items:1
            },
            768:{
                items:2
            },
            992:{
                items:3
            }
        }
    });
    // WhatsApp Form
// WhatsApp Form - Envio via AJAX com feedback visual
$('#whatsappForm').on('submit', function (e) {
    e.preventDefault(); // Impede o reload da página

    $.ajax({
        type: 'POST',
        url: 'send-email.php', // Arquivo PHP que processa o envio
        data: $(this).serialize(),
        success: function (response) {
            const msg = $('#formMessage');

            if (response.trim() === 'success') {
                msg.html(`
                    <div class="alert alert-success text-white bg-success border-0 fade show mt-3" role="alert">
                        ✅ Sua solicitação foi enviada com sucesso! Entraremos em contato em breve.
                    </div>
                `);
                $('#whatsappForm')[0].reset();

                // Some suavemente após 5 segundos
                setTimeout(() => {
                    msg.fadeOut('slow', function() {
                        $(this).html('').show();
                    });
                }, 5000);
            } else {
                msg.html(`
                    <div class="alert alert-danger text-white bg-danger border-0 fade show mt-3" role="alert">
                        ❌ Ocorreu um erro ao enviar sua mensagem. Tente novamente mais tarde.
                    </div>
                `);
            }
        },
        error: function () {
            $('#formMessage').html(`
                <div class="alert alert-warning text-white bg-warning border-0 fade show mt-3" role="alert">
                    ⚠️ Não foi possível enviar. Verifique sua conexão e tente novamente.
                </div>
            `);
        },
    });
});
// Botões WhatsApp em todas as páginas
$('.btn-whatsapp').on('click', function(e) {
    e.preventDefault(); // impede recarregar a página

    const number = "5581987639601"; // número da empresa
    const message = "Olá, gostaria de solicitar um orçamento!"; // mensagem padrão
    const text = encodeURIComponent(message);
    let url = "";

    // Detecta se é celular
    if (/Android|iPhone|iPad|iPod|Windows Phone/i.test(navigator.userAgent)) {
        url = `https://api.whatsapp.com/send?phone=${number}&text=${text}`;
    } else {
        url = `https://web.whatsapp.com/send?phone=${number}&text=${text}`;
    }

    // Abre WhatsApp
    window.open(url, '_blank');
});


})(jQuery);

