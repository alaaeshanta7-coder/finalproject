
        var backgrounds = document.querySelectorAll('.background');

        // slider and the images
        const slider = document.querySelector('.slider-images');
        const images = Array.from(slider.children);

        // here is where to set initial image index
        let imageIndex = 0;

        // this one is for updating
        function updateSlider() {

            // remove all images here
            images.forEach(image => {
                image.classList.remove('active', 'previous', 'next', 'inactive');
            });

            // i put the first which is the active img to be the first one
            images[imageIndex].classList.add('active');

            // put the prev
            if (imageIndex - 1 >= 0) {
                images[imageIndex - 1].classList.add('previous');
            } else {
                images[images.length - 1].classList.add('previous');
            }

            // next will be after the img
            if (imageIndex + 1 < images.length) {
                images[imageIndex + 1].classList.add('next');
            } else {
                images[0].classList.add('next');
            }

            // here the last one
            images.forEach((image, index) => {
                if (
                    index !== imageIndex &&
                    index !== (imageIndex - 1 + images.length) % images.length &&
                    index !== (imageIndex + 1) % images.length
                ) {
                    image.classList.add('inactive');
                }
            });

            //opacity so they wont show all of em  in the smaae time
            backgrounds.forEach((background) => {
                background.style.opacity = 0;
            });

            
            if (images[imageIndex].classList.contains('active')) {
                backgrounds[imageIndex].style.opacity = 1;
            }

           
            imageIndex = (imageIndex + 1) % images.length;
        }

        //setup
        images[1].classList.add('next');
        images[2].classList.add('inactive');
        images[3].classList.add('inactive');
        images[4].classList.add('previous');
        images[0].classList.add('active');

        //background setup
        backgrounds[0].style.opacity = 1;

        // Update the slider every 3 seconds
        setInterval(updateSlider, 3000);
   