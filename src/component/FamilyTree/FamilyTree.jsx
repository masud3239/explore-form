import Grandpa from "./Grandpa";
import './FamilyTree.css'
import { AssetContext } from "../Context/Context";


const FamilyTree = () => {

    const asset = 'diamond';
    const newAsset = 'gold';
    return (
        <div className="family-tree">
            <h1 className="text-center text-3xl">Family Tree</h1>
            
            <AssetContext.Provider value={newAsset}>
                <Grandpa asset={asset}></Grandpa>
            </AssetContext.Provider>
            
        </div>
    );
};

export default FamilyTree;
