import React from 'react'
import { Tag } from 'lucide-react';
import { useDebounce } from '../../lib/hooks/use-debounce';
import { AnimatePresence, motion } from 'framer-motion';
import { useNavigateWithTransition } from '../../lib/hooks/use-navigate-with-transition';
import { Card, CardContent } from '../ui/card';
type TProps = {
   data: {
      id: string;
      title: string;
      slug: string;
      date: Date | string;
      category: string;
      thumbnail: string;
      gallery: string[];
      description: string;
   }[]
   search: string
}
const EventsCards = ({ data, search }: TProps) => {
   const debouncedSearch = useDebounce(search, 400);
   const filteredData = data.filter((item) => {

      return item.title
         .toLowerCase()
         .includes(debouncedSearch.toLowerCase());
   });
   return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
         <AnimatePresence mode="popLayout">
            {filteredData.length > 0 ? (
               filteredData.map((event) => (
                  <div className='flex items-center justify-center px-6'>
                     <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, ease: 'easeOut' }}
                        className='w-full max-w-sm'>
                        <Card className='p-0 w-full gap-0 border-0 overflow-hidden'>
                           <motion.div
                              initial={{ opacity: 0, scale: 0.95 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ duration: 0.5, delay: 0.1 }}>
                              <img
                                 src={event.thumbnail}
                                 alt='matdash'
                                 height={220}
                                 width={500}
                                 className='rounded-t-xl'
                              />
                           </motion.div>

                           <CardContent className='p-6 pt-5'>
                              <motion.div
                                 initial='hidden'
                                 animate='visible'
                                 variants={{
                                    visible: { transition: { staggerChildren: 0.15 } },
                                 }}>
                                 <motion.h6
                                    variants={{
                                       hidden: { opacity: 0, y: 20 },
                                       visible: { opacity: 1, y: 0 },
                                    }}
                                    transition={{ duration: 0.4 }}
                                    className='text-lg font-semibold text-foreground'>
                                    Figma tips and tricks with Stephan
                                 </motion.h6>

                                 <motion.p
                                    variants={{
                                       hidden: { opacity: 0, y: 20 },
                                       visible: { opacity: 1, y: 0 },
                                    }}
                                    transition={{ duration: 0.45 }}
                                    className='text-sm font-medium text-muted-foreground mt-2'>
                                    Nullam lobortis sodales dolor vitae viverra.
                                    <br />
                                    Cras lacinia bibendum metus vel rhoncus.
                                 </motion.p>
                              </motion.div>

                              <motion.div
                                 className='flex mt-4'
                                 initial='hidden'
                                 animate='visible'
                                 variants={{
                                    visible: {
                                       transition: { staggerChildren: 0.12 },
                                    },
                                 }}>
                                 <motion.div
                                    variants={{
                                       hidden: { opacity: 0, scale: 1 },
                                       visible: { opacity: 1, scale: 1 },
                                    }}
                                    whileHover={{ scale: 1.08 }}
                                    transition={{ type: 'spring', stiffness: 250 }}
                                    className='-ms-2'>
                                    <div className='bg-primary-foreground outline-2 outline-background h-10 w-10 flex justify-center items-center text-foreground rounded-full text-base font-medium'>
                                       +4
                                    </div>
                                 </motion.div>
                              </motion.div>
                           </CardContent>
                        </Card>
                     </motion.div>
                  </div>
               ))
            ) : (
               <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="col-span-3"
               >
                  Sem eventos
               </motion.p>
            )}
         </AnimatePresence>
      </div>
   )
}

export default EventsCards;
