import React from 'react';
import { useAppContext } from '../context/AppContext';

const FilterSidebar = () => {
    // Get the new filter states and setters from the context
    const {
        selectedAvailability,
        setSelectedAvailability,
        selectedTags,
        setSelectedTags,
        selectedColors,
        setSelectedColors,
        selectedPlatings,
        setSelectedPlatings
    } = useAppContext();

    const handleFilterChange = (setter, item, isMultiSelect = true) => {
        if (isMultiSelect) {
            setter(prevItems => {
                if (prevItems.includes(item)) {
                    return prevItems.filter(i => i !== item);
                } else {
                    return [...prevItems, item];
                }
            });
        } else {
            // This is for single selection, like "All Products"
            setter([item]);
        }
    };
    
    // The handleSingleSelection logic is no longer needed since it's handled by handleFilterChange
    // with the isMultiSelect parameter. However, let's keep the handleFilterChange simple
    // and create individual functions for clarity, which is a common pattern.

    const handleAvailabilityChange = (item) => {
        handleFilterChange(setSelectedAvailability, item);
    };

    const handleTagsChange = (item) => {
        handleFilterChange(setSelectedTags, item);
    };

    const handleColorsChange = (item) => {
        handleFilterChange(setSelectedColors, item);
    };

    const handlePlatingsChange = (item) => {
        handleFilterChange(setSelectedPlatings, item);
    };

    return (
        <div className="filter-sidebar-container">
            {/* Availability Section */}
            <div className="filter-section">
                <h3 className="filter-heading">Availability</h3>
                <div className="filter-item">
                    <input
                        type="checkbox"
                        id="outOfStock"
                        onChange={() => handleAvailabilityChange('Exclude Out of Stock')}
                        checked={selectedAvailability.includes('Exclude Out of Stock')}
                    />
                    <label htmlFor="outOfStock">Exclude Out of Stock</label>
                </div>
                <div className="filter-item">
                    <input
                        type="checkbox"
                        id="bulkProducts"
                        onChange={() => handleAvailabilityChange('Only Bulk Products')}
                        checked={selectedAvailability.includes('Only Bulk Products')}
                    />
                    <label htmlFor="bulkProducts">Only Bulk Products</label>
                </div>
            </div>

            {/* Tags Section */}
            <div className="filter-section">
                <h3 className="filter-heading">Tags</h3>
                <div className="filter-list">
                    <div className="filter-item">
                        <input type="checkbox" id="designer" onChange={() => handleTagsChange('Designer')} checked={selectedTags.includes('Designer')} />
                        <label htmlFor="designer">Designer</label>
                    </div>
                    <div className="filter-item">
                        <input type="checkbox" id="fullStone" onChange={() => handleTagsChange('Full Stone')} checked={selectedTags.includes('Full Stone')} />
                        <label htmlFor="fullStone">Full Stone</label>
                    </div>
                    <div className="filter-item">
                        <input type="checkbox" id="northStyle" onChange={() => handleTagsChange('North Style')} checked={selectedTags.includes('North Style')} />
                        <label htmlFor="northStyle">North Style</label>
                    </div>
                    <div className="filter-item">
                        <input type="checkbox" id="southStyle" onChange={() => handleTagsChange('South Style')} checked={selectedTags.includes('South Style')} />
                        <label htmlFor="southStyle">South Style</label>
                    </div>
                    <div className="filter-item">
                        <input type="checkbox" id="fancy" onChange={() => handleTagsChange('Fancy')} checked={selectedTags.includes('Fancy')} />
                        <label htmlFor="fancy">Fancy</label>
                    </div>
                    <div className="filter-item">
                        <input type="checkbox" id="pcBangles" onChange={() => handleTagsChange('2 Pc Bangles')} checked={selectedTags.includes('2 Pc Bangles')} />
                        <label htmlFor="pcBangles">2 Pc Bangles</label>
                    </div>
                    <div className="filter-item">
                        <input type="checkbox" id="plainGold" onChange={() => handleTagsChange('Plain Gold')} checked={selectedTags.includes('Plain Gold')} />
                        <label htmlFor="plainGold">Plain Gold</label>
                    </div>
                </div>
            </div>

            {/* Color Section */}
            <div className="filter-section">
                <h3 className="filter-heading">Color</h3>
                <div className="filter-list">
                    <div className="filter-item">
                        <input type="checkbox" id="brown" onChange={() => handleColorsChange('BROWN')} checked={selectedColors.includes('BROWN')} />
                        <label htmlFor="brown">BROWN</label>
                    </div>
                    <div className="filter-item">
                        <input type="checkbox" id="feroza" onChange={() => handleColorsChange('FEROZA')} checked={selectedColors.includes('FEROZA')} />
                        <label htmlFor="feroza">FEROZA</label>
                    </div>
                    <div className="filter-item">
                        <input type="checkbox" id="raniGreen" onChange={() => handleColorsChange('RANI GREEN')} checked={selectedColors.includes('RANI GREEN')} />
                        <label htmlFor="raniGreen">RANI GREEN</label>
                    </div>
                    <div className="filter-item">
                        <input type="checkbox" id="pink" onChange={() => handleColorsChange('PINK')} checked={selectedColors.includes('PINK')} />
                        <label htmlFor="pink">PINK</label>
                    </div>
                    <div className="filter-item">
                        <input type="checkbox" id="purpleGreen" onChange={() => handleColorsChange('PURPLE GREEN')} checked={selectedColors.includes('PURPLE GREEN')} />
                        <label htmlFor="purpleGreen">PURPLE GREEN</label>
                    </div>
                    <div className="filter-item">
                        <input type="checkbox" id="aqua" onChange={() => handleColorsChange('AQUA')} checked={selectedColors.includes('AQUA')} />
                        <label htmlFor="aqua">AQUA</label>
                    </div>
                    <div className="filter-item">
                        <input type="checkbox" id="ramaGreen" onChange={() => handleColorsChange('RAMA GREEN')} checked={selectedColors.includes('RAMA GREEN')} />
                        <label htmlFor="ramaGreen">RAMA GREEN</label>
                    </div>
                </div>
            </div>

            {/* Plating Section */}
            <div className="filter-section">
                <h3 className="filter-heading">Plating</h3>
                <div className="filter-list">
                    <div className="filter-item">
                        <input type="checkbox" id="highGold" onChange={() => handlePlatingsChange('High Gold')} checked={selectedPlatings.includes('High Gold')} />
                        <label htmlFor="highGold">High Gold</label>
                    </div>
                    <div className="filter-item">
                        <input type="checkbox" id="oxidizedSilver" onChange={() => handlePlatingsChange('Oxidized Silver')} checked={selectedPlatings.includes('Oxidized Silver')} />
                        <label htmlFor="oxidizedSilver">Oxidized Silver</label>
                    </div>
                    <div className="filter-item">
                        <input type="checkbox" id="mehendi" onChange={() => handlePlatingsChange('Mehendi')} checked={selectedPlatings.includes('Mehendi')} />
                        <label htmlFor="mehendi">Mehendi</label>
                    </div>
                    <div className="filter-item">
                        <input type="checkbox" id="twoTone" onChange={() => handlePlatingsChange('Two Tone')} checked={selectedPlatings.includes('Two Tone')} />
                        <label htmlFor="twoTone">Two Tone</label>
                    </div>
                    <div className="filter-item">
                        <input type="checkbox" id="whiteRodium" onChange={() => handlePlatingsChange('White Rodium')} checked={selectedPlatings.includes('White Rodium')} />
                        <label htmlFor="whiteRodium">White Rodium</label>
                    </div>
                    <div className="filter-item">
                        <input type="checkbox" id="blackRodium" onChange={() => handlePlatingsChange('Black Rodium')} checked={selectedPlatings.includes('Black Rodium')} />
                        <label htmlFor="blackRodium">Black Rodium</label>
                    </div>
                    <div className="filter-item">
                        <input type="checkbox" id="roseGold" onChange={() => handlePlatingsChange('Rose Gold')} checked={selectedPlatings.includes('Rose Gold')} />
                        <label htmlFor="roseGold">Rose Gold</label>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FilterSidebar;