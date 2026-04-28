const fs = require('fs');
const path = require('path');

const images = [
    { src: "C:\\Users\\PRENEEL\\.gemini\\antigravity\\brain\\33e37a7b-2f3f-415e-8081-f348e6a556f8\\burger_mania_preview_1777382479948.png", dest: "d:\\hit\\portfolio\\client\\public\\burger_mania_preview.png" },
    { src: "C:\\Users\\PRENEEL\\.gemini\antigravity\\brain\\33e37a7b-2f3f-415e-8081-f348e6a556f8\\car_rental_preview_1777382498497.png", dest: "d:\\hit\\portfolio\\client\\public\\car_rental_preview.png" },
    { src: "C:\\Users\\PRENEEL\\.gemini\\antigravity\\brain\\33e37a7b-2f3f-415e-8081-f348e6a556f8\\shopping_app_preview_1777382512427.png", dest: "d:\\hit\\portfolio\\client\\public\\shopping_app_preview.png" },
    { src: "C:\\Users\\PRENEEL\\.gemini\\antigravity\\brain\\33e37a7b-2f3f-415e-8081-f348e6a556f8\\mern_stack_preview_1777382530089.png", dest: "d:\\hit\\portfolio\\client\\public\\mern_stack_preview.png" }
];

images.forEach(img => {
    try {
        if (fs.existsSync(img.src)) {
            fs.copyFileSync(img.src, img.dest);
            console.log(`Copied: ${path.basename(img.dest)}`);
        } else {
            console.error(`Source not found: ${img.src}`);
        }
    } catch (err) {
        console.error(`Error copying ${img.dest}: ${err.message}`);
    }
});
