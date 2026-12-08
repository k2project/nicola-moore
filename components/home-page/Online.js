import React from 'react';

export default function Online() {
    return (
        <section className='online'>
            <div className='section-img'>
                <div className='cover cover--white'></div>
                <div className='section-stripline'>
                    Time to <span className='color--theme'>connect...</span>
                    <p>
                        Time to learn what’s getting in the way... to understand
                        your relationships... to enjoy life.
                    </p>
                </div>
            </div>
            <div
                className='section-text bg--secondary-dark therapy-benefits'
                id='online'
            >
                <h2 className='section-title'>
                    BENEFIT FROM THERAPY
                    <b className='color--theme'> WHEREVER YOU ARE...</b>
                </h2>

                <p>
                    With in-person or online sessions available, I offer therapy
                    sessions in the way you prefer. Is one better than the
                    other? In my opinion, they are just different experiences,
                    but one important difference is that with the choice of
                    delivery comes added accessibility. Maybe an online session
                    means that you can find the time, attend when you are able
                    to and speak in a place that makes you feel more comfortable
                    – very important factors. Perhaps the unique experience of
                    coming to my consulting room and sitting together in-person
                    adds a dimension you find appealing; whichever it is, I want
                    the choice to be yours.
                </p>
                <p>
                    Either way, I offer a safe place for you to tell your story,
                    explore your feelings and together we can navigate the
                    issues that are troubling you.
                </p>
                <p>
                    <strong>
                        It’s never been easier to get the support you need.
                    </strong>
                </p>
            </div>
        </section>
    );
}
