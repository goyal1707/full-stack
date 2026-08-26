//
//  FruitAPIHelper.swift
//  FruitDetailAPI
//
//  Created by Saurabh Goyal on 25/08/26.
//

import Foundation

class FruitAPIHelper {
    
    static func getFruitDetail(url: String) async throws -> [FruitAPIResponse] {
        guard let mUrl = URL(string: url) else {
           throw AppError.invalidResponse
        }
        var urlRequest = URLRequest(url: mUrl)
        urlRequest.httpMethod = "GET"
        let response:[FruitAPIResponse] = try await HttpUtility.shared.getData(request: urlRequest)
        return response
    }
}
