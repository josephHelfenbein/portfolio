import Image from 'next/image';
import picture from '../../public/headshot.png';
export default function Card( ){
    return (
      <div>
        <div className='justify-center flex md:m-0 m-1 mt-4'>
            <article className="flex items-center max-w-4xl justify-center">
              <div>
                <div className="flex justify-center sm:flex-row flex-col items-center gap-5">
                  <Image
                    alt=""
                    src={picture}
                    className="w-32 mt-8 md:m-6 object-cover"
                  />
                  <div className="flex flex-col items-center">
                    <h2 className="text-2xl md:text-4xl mb-4 font-semibold tracking-tighter text-black dark:text-white">Hi 👋, I'm Joseph J Helfenbein</h2>
                    <p className="mt-2 text-xs mr-2 font-medium text-gray-900 dark:text-gray-50 text-center">
                      🎓 Computer Science & Physics Student @ CCNY
                    </p>
                  </div>
                </div>
                <hr className="my-6 border-gray-300 dark:border-gray-700" />
                <p className="mt-5 text-xs md:text-sm font-medium text-gray-900 dark:text-gray-50">
                 Computer Science & Physics student working on systems and graphics programming in C++. Building a custom Vulkan game engine with a released game on it. Spent this summer at Google on its kernel-bypass networking stack, building fast-path test synchronization and profiling infrastructure. Previously built real-time esports infrastructure at EA and distributed backend systems at HubSpot. Also work on CUDA kernel optimization and lock-free concurrency. Interested in low-latency systems, performance optimization, and how hardware shapes software design.
                </p>
              </div>
            </article>
          </div>
      </div>
    )
}