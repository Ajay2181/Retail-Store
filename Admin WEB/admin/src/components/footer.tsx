import Link from 'next/link';

export const Footer = () => (
    <footer className='bg-background h-16 flex items-center justify-end border-t px-50 w-full'>
        {/*<div className='container flex items-center  justify-end px-4 md:px-6'>*/}

            <nav className='flex items-center  space-x-4 text-sm '>
                <Link href='#' className='hover:underline' prefetch={false}>
                    About
                </Link>
                <Link href='#' className='hover:underline' prefetch={false}>
                    Contact
                </Link>
                <Link href='#' className='hover:underline' prefetch={false}>
                    Privacy Policy
                </Link>
                <Link href='#' className='hover:underline' prefetch={false}>
                    Terms
                </Link>
            </nav>
        {/*</div>*/}
    </footer>
);