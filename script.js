jQuery(function () {
    var $wrap = jQuery('#plugin__captcha_wrapper');
    if (!$wrap.length) return;

    /**
     * Autofill and hide the whole CAPTCHA stuff in the simple JS mode
     */
    var $code = jQuery('#plugin__captcha_code');
    if ($code.length) {
        var $box = $wrap.find('input[type=text]');
        $box.first().val($code.text().replace(/([^A-Z])+/g, ''));
        $wrap.hide();
    }

    /**
     * Add a HTML5 player for the audio version of the CAPTCHA
     */
    var $audiolink = $wrap.find('a.audiolink');
    if ($audiolink.length) {
        var audio = document.createElement('audio');
        if (audio) {
            audio.src = $audiolink.attr('href');
            $wrap.append(audio);
            $audiolink.click(function (e) {
                audio.play();
                e.preventDefault();
                e.stopPropagation();
            });
        }
    }

    /**
     * Add a 3x3 grid CAPTCHA
     */
    var $grid = $wrap.find('.captcha-cell-wrapper');
    if ($grid.length) {
        var $cells = $grid.find('.captcha-cell');
        var $input = $wrap.find('input[type=text]').first();
        var $submit = $wrap.find('button[type=submit]');

        // Add click handler to cells
        $cells.click(function () {
            var $cell = jQuery(this);
            if ($cell.hasClass('selected')) {
                $cell.removeClass('selected');
            } else {
                $cell.addClass('selected');
            }
            updateInput();
        });

        // Update input value based on selected cells
        function updateInput() {
            var selected = [];
            $cells.each(function () {
                if (jQuery(this).hasClass('selected')) {
                    selected.push(jQuery(this).attr("value"));
                }
            });
            $input.val(selected.join('.'));
        }

        // Handle form submission
        $submit.click(function (e) {
            if ($input.val().trim() === '') {
                e.preventDefault();
                alert('Please select at least one cell.');
            }
        });
    }
});
