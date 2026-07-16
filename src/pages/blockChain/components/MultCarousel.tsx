import { DappTopList, DappTypeItem } from '@/dataType';
import { handleDappTop } from '@/plugins/request/api';
import { useCallback, useEffect, useState } from 'react';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import ImageWithFallback from './ImageWithFallback';

const MultCarousel = () => {
  const [dappTopList, setDappTopList] = useState<DappTopList | null>(null);
  const handleGetTypeList = useCallback(async () => {
    const res = await handleDappTop();
    setDappTopList(res);
  }, []);
  useEffect(() => {
    handleGetTypeList();
  }, [handleGetTypeList]);
  return (
    <div
      style={{
        paddingBottom: '30px',
        position: 'relative'
      }}>
      {dappTopList ? (
        <Carousel
          additionalTransfrom={0}
          arrows
          autoPlay={true}
          autoPlaySpeed={2000}
          centerMode={false}
          className="mult-carousel"
          containerClass="container"
          dotListClass=""
          draggable
          focusOnSelect={true}
          infinite
          itemClass=""
          keyBoardControl
          minimumTouchDrag={80}
          pauseOnHover
          renderArrowsWhenDisabled={false}
          renderButtonGroupOutside={false}
          renderDotsOutside
          responsive={{
            desktop: {
              breakpoint: {
                max: 3000,
                min: 1024
              },
              items: 1,
              partialVisibilityGutter: 40
            },
            mobile: {
              breakpoint: {
                max: 464,
                min: 0
              },
              items: 1,
              partialVisibilityGutter: 30
            },
            tablet: {
              breakpoint: {
                max: 1024,
                min: 464
              },
              items: 1,
              partialVisibilityGutter: 30
            }
          }}
          rewind={false}
          rewindWithAnimation={false}
          rtl={false}
          shouldResetAutoplay
          showDots
          sliderClass=""
          slidesToSlide={1}
          swipeable>
          {dappTopList.map((item: DappTypeItem) => {
            return (
              <ImageWithFallback
                alt={item.name}
                key={item.id}
                src={item.logoUrl}
                fallback="https://images.unsplash.com/photo-1549989476-69a92fa57c36?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=800&q=60"
              />
            );
          })}
        </Carousel>
      ) : (
        ''
      )}
    </div>
  );
};

export default MultCarousel;
