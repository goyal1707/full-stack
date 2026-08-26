//
//  FruitModel.swift
//  FruitDetailAPI
//
//  Created by Saurabh Goyal on 25/08/26.
//

import Foundation

@MainActor
@Observable
class FruitViewModel {
    var fruitDetails: [FruitAPIResponse] = []
    
    func callFruitAPI() {
        Task {
           await fetchAPI()
        }
    }
    
    func fetchAPI() async {
        do {
            fruitDetails = try await FruitAPIHelper.getFruitDetail(url: "https://fruityvice.com/api/fruit/all")
            print("Response => \(fruitDetails)")
        } catch {
            print("Error in fetching response")
        }
        
    }
}

