import puppeteer from "puppeteer";

const getRating = (rating_str) => {
    let rating = 0;
    switch (rating_str) {
        case 'Zero':
            rating = 0;
            break;
        case 'One':
            rating = 1;
            break;
        case 'Two':
            rating = 2;
            break;
        case 'Three':
            rating = 3;
            break;
        case 'Four':
            rating = 4;
            break;
        case 'Five':
            rating = 5;
            break;
    }

    return rating;
};

const scrape = async () => {
    const browser = await puppeteer.launch();
    const page = await browser.newPage();

    let url = 'https://books.toscrape.com/';

    await page.goto(url);
    const limit = await page.evaluate(() => {
        const pageNostr = document.querySelector('.pager > li').innerText.toString().split(' ')[3];
        return Number(pageNostr);
    });


    let i = 2;
    let rawBooks = [];
    do {
        const rawBooksCurr = await page.evaluate(() => {
            const bookElements = document.querySelectorAll('.product_pod');
            return Array.from(bookElements).map((book) => {
                const title = book.querySelector('h3 > a').getAttribute('title');
                const rating_str = book.querySelector('p').getAttribute('class').split(' ')[1];
                const product = book.querySelectorAll('div > p');
                const price = product[0].innerText;
                const availability = product[1].innerText.toString().trim();

                return { title, rating_str, price, availability };
            });
        });
        rawBooks.push(...rawBooksCurr);
        await Promise.all([
            page.waitForNavigation(),
            page.click('.next > a')
        ]);
        i++;
    }
    while (i <= limit);



    const books = rawBooks.map((book) => {
        return {
            title: book.title,
            rating: getRating(book.rating_str),
            price: book.price,
            availability: book.availability,
        };
    });

    await browser.close();

    return books;
};

export default scrape;