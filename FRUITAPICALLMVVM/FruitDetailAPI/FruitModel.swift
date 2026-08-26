//
//  FruiteModel.swift
//  FruitDetailAPI
//
//  Created by Saurabh Goyal on 25/08/26.
//

import Foundation

struct FruitAPIResponse: Decodable {
    let name: String
    let id: Int
    let family: String
    let order: String
    let genus: String
    let nutritions: Nutritions
}

struct Nutritions: Decodable {
    let calories: Double
    let fat: Double
    let sugar: Double
    let carbohydrates: Double
    let protein: Double
}
enum AppError: Error, LocalizedError {
    case invalidResponse
    case decodingFailed
    
    var errorDescription: String {
        switch self {
        case .invalidResponse: return "Server Sent invalid response"
        case .decodingFailed: return "Could not parse the response"
        }
    }
}
