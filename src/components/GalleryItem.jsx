const GalleryItem = ({ image, styles }) => {
   return (
      <div className={`group overflow-hidden ${styles}`}>
         <img className="group-hover:scale-110 transition-transform duration-500 w-full h-auto object-cover" src={image} alt="Image" />
      </div>
   );
};

export default GalleryItem;
