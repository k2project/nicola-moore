import Link from 'next/link';

export default function Fees() {
    return (
        <section className='section-text bg--theme fees' id='fees'>
            <h2 className='section-title'>Fees</h2>
            <p>
                <strong>
                    I charge £100 per session which is a standard 50 minutes.
                </strong>
            </p>
            <p>
                I have some discretionary reduced fees for{' '}
                <strong>clients in training</strong> (psychotherapy or clinical
                psychology); these are considered upon discussion of details.
            </p>
            <p>
                I charge the same amount for your{' '}
                <strong>initial consultation</strong> because I consider it to
                be an important first step and part of the therapy. At this
                meeting you will be able to tell me something about yourself and
                what is happening in your life that has brought you to this
                point of seeking therapy. We can discuss what therapy might be
                like for you, what your concerns or aspirations are along with
                when and how we might be able to meet regularly.
            </p>
            <div className='btn-box'>
                <Link href='/#contact' className='btn'>
                    Request a session now
                </Link>
            </div>
        </section>
    );
}
